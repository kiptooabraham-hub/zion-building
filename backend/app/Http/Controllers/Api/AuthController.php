<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\VerifySetupEmail;
use App\Models\EmailVerification;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

class AuthController extends Controller
{
    use ApiResponse;

    /**
     * Check whether the initial Super Admin setup is required.
     */
    public function setupStatus(): JsonResponse
    {
        $setupRequired = !User::role('Super Admin')->exists();

        return $this->success(
            [
                'setup_required' => $setupRequired,
            ],
            'Setup status retrieved successfully.'
        );
    }

    /**
     * Send a 6-digit OTP for initial administrator email verification.
     *
     * This is only available before the first Super Admin
     * account has been created.
     */
    public function sendSetupVerification(Request $request): JsonResponse
    {
        if (User::role('Super Admin')->exists()) {
            return $this->error(
                'Administrator setup has already been completed.',
                403
            );
        }

        $validated = $request->validate([
            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],
        ]);

        $email = strtolower(trim($validated['email']));

        $existing = EmailVerification::where(
            'email',
            $email
        )->first();

        /*
         * Prevent requesting OTPs too frequently.
         */
        if (
            $existing &&
            $existing->last_sent_at &&
            $existing->last_sent_at->gt(
                now()->subSeconds(60)
            )
        ) {
            return $this->error(
                'Please wait 60 seconds before requesting another verification code.',
                429
            );
        }

        /*
         * Generate a cryptographically secure 6-digit OTP.
         */
        $otp = (string) random_int(100000, 999999);

        /*
         * Any previous setup verification token must be invalidated
         * when a new OTP is requested.
         */
        Cache::forget($this->setupVerificationCacheKey($email));

        /*
         * Store only the hashed OTP.
         */
        EmailVerification::updateOrCreate(
            [
                'email' => $email,
            ],
            [
                'otp_hash' => Hash::make($otp),
                'expires_at' => now()->addMinutes(10),
                'attempts' => 0,
                'last_sent_at' => now(),
                'verified_at' => null,
            ]
        );

        /*
         * Send OTP to the user's email.
         */
        Mail::to($email)->send(
            new VerifySetupEmail($otp)
        );

        return $this->success(
            null,
            'Verification code sent successfully.'
        );
    }

    /**
     * Verify the 6-digit initial setup OTP.
     *
     * Successful verification generates a short-lived setup token.
     * The token must be supplied when creating the Super Admin.
     */
    public function verifySetupEmail(Request $request): JsonResponse
    {
        if (User::role('Super Admin')->exists()) {
            return $this->error(
                'Administrator setup has already been completed.',
                403
            );
        }

        $validated = $request->validate([
            'email' => [
                'required',
                'email',
                'max:255',
            ],

            'otp' => [
                'required',
                'digits:6',
            ],
        ]);

        $email = strtolower(trim($validated['email']));

        $verification = EmailVerification::where(
            'email',
            $email
        )->first();

        if (!$verification) {
            return $this->error(
                'No verification request was found. Please request a new code.',
                422
            );
        }

        /*
         * Check OTP expiry.
         */
        if (
            !$verification->expires_at ||
            $verification->expires_at->isPast()
        ) {
            return $this->error(
                'This verification code has expired. Please request a new code.',
                422
            );
        }

        /*
         * Prevent unlimited OTP attempts.
         */
        if ($verification->attempts >= 5) {
            return $this->error(
                'Too many verification attempts. Please request a new code.',
                429
            );
        }

        /*
         * Compare submitted OTP with stored hash.
         */
        if (
            !Hash::check(
                $validated['otp'],
                $verification->otp_hash
            )
        ) {
            $verification->increment('attempts');

            return $this->error(
                'Invalid verification code.',
                422
            );
        }

        /*
         * Mark email as verified.
         */
        $verification->update([
            'verified_at' => now(),
            'attempts' => 0,
        ]);

        /*
         * Generate a one-time setup verification token.
         *
         * The plaintext token is returned only to the frontend.
         * Only its hash is stored in the cache.
         */
        $verificationToken = Str::random(64);

        Cache::put(
            $this->setupVerificationCacheKey($email),
            Hash::make($verificationToken),
            now()->addMinutes(15)
        );

        return $this->success(
            [
                'verified' => true,
                'email' => $email,
                'verification_token' => $verificationToken,
                'expires_in' => 900,
            ],
            'Email verified successfully.'
        );
    }

    /**
     * Create the first Super Admin account.
     *
     * The email must have been verified through the OTP flow
     * and the resulting verification token must be valid.
     */
    public function setupSuperAdmin(Request $request): JsonResponse
    {
        /*
         * Only one initial Super Admin setup is allowed.
         */
        if (User::role('Super Admin')->exists()) {
            return $this->error(
                'Super Admin account has already been configured.',
                403
            );
        }

        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],

            'password' => [
                'required',
                'string',
                'min:8',
                'confirmed',
            ],

            'verification_token' => [
                'required',
                'string',
                'size:64',
            ],
        ]);

        $email = strtolower(trim($validated['email']));

        /*
         * Retrieve the verification token hash generated
         * after successful OTP verification.
         */
        $cacheKey = $this->setupVerificationCacheKey($email);

        $storedTokenHash = Cache::get($cacheKey);

        if (!$storedTokenHash) {
            return $this->error(
                'Email verification has expired. Please verify your email again.',
                422
            );
        }

        /*
         * Verify that this is the same token issued after
         * successful OTP verification.
         */
        if (
            !Hash::check(
                $validated['verification_token'],
                $storedTokenHash
            )
        ) {
            return $this->error(
                'Invalid email verification token. Please verify your email again.',
                422
            );
        }

        /*
         * Make sure the email has actually been marked verified.
         */
        $verification = EmailVerification::where(
            'email',
            $email
        )
            ->whereNotNull('verified_at')
            ->first();

        if (!$verification) {
            return $this->error(
                'Please verify your email address before creating the administrator account.',
                422
            );
        }

        /*
         * Create the first administrator inside a transaction.
         */
        $user = DB::transaction(function () use ($validated, $email) {
            /*
             * Lock the Super Admin role row so concurrent setup
             * requests are serialized on databases such as MySQL.
             */
            $superAdminRole = Role::query()
                ->where('name', 'Super Admin')
                ->where('guard_name', 'web')
                ->lockForUpdate()
                ->first();

            if (!$superAdminRole) {
                throw new \RuntimeException(
                    'The Super Admin role has not been initialized.'
                );
            }

            /*
             * Recheck inside the locked transaction. Only one
             * request can create the initial Super Admin.
             */
            if (User::role('Super Admin')->exists()) {
                return null;
            }

            $user = User::create([
                'name' => trim($validated['name']),
                'email' => $email,
                'password' => $validated['password'],
            ]);

            $user->assignRole($superAdminRole);

            return $user;
        });

        if (!$user) {
            return $this->error(
                'Super Admin account has already been configured.',
                403
            );
        }

        /*
         * Delete the verification record.
         */
        $verification->delete();

        /*
         * Make the verification token one-time-use.
         */
        Cache::forget($cacheKey);

        /*
         * Load roles for the frontend response.
         */
        $user->load('roles');

        /*
         * Create Sanctum authentication token.
         */
        $token = $user
            ->createToken('admin-token')
            ->plainTextToken;

        return $this->success(
            [
                'token' => $token,
                'user' => $user,
            ],
            'Super Admin account created successfully.'
        );
    }

    /**
     * Authenticate an existing user.
     */
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => [
                'required',
                'email',
            ],

            'password' => [
                'required',
                'string',
            ],
        ]);

        $email = strtolower(trim($credentials['email']));

        $user = User::where(
            'email',
            $email
        )->first();

        if (
            !$user ||
            !Hash::check(
                $credentials['password'],
                $user->password
            )
        ) {
            return $this->error(
                'Invalid email or password.',
                401
            );
        }

        $user->load('roles');

        $token = $user
            ->createToken('admin-token')
            ->plainTextToken;

        return $this->success(
            [
                'token' => $token,
                'user' => $user,
            ],
            'Login successful.'
        );
    }

    /**
     * Return the currently authenticated user.
     */
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        if ($user) {
            $user->load('roles');
        }

        return $this->success(
            $user,
            'Current user retrieved successfully.'
        );
    }

    /**
     * Logout the currently authenticated user.
     */
    public function logout(Request $request): JsonResponse
    {
        $user = $request->user();

        if (
            $user &&
            $user->currentAccessToken()
        ) {
            $user->currentAccessToken()->delete();
        }

        return $this->success(
            null,
            'Logged out successfully.'
        );
    }

    /**
     * Generate the cache key used for initial setup verification.
     */
    private function setupVerificationCacheKey(string $email): string
    {
        return 'setup_email_verified:' . hash('sha256', $email);
    }
}