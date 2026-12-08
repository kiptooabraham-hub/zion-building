<?php

namespace Tests\Feature;

use App\Mail\VerifySetupEmail;
use App\Models\EmailVerification;
use App\Models\User;
use Database\Seeders\PermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class InitialSuperAdminSetupTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(PermissionSeeder::class);
        Mail::fake();
    }

    public function test_initial_super_admin_can_be_created_after_email_verification(): void
    {
        $email = 'first-admin@example.com';

        $this->postJson('/api/setup/send-verification', [
            'email' => $email,
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $verification = EmailVerification::where('email', $email)->firstOrFail();

        Mail::assertSent(VerifySetupEmail::class, function (VerifySetupEmail $mail) use ($verification) {
            $this->assertTrue(Hash::check($mail->otp, $verification->otp_hash));
            $this->assertNotSame($mail->otp, $verification->otp_hash);

            return true;
        });

        $otp = null;

        Mail::assertSent(VerifySetupEmail::class, function (VerifySetupEmail $mail) use (&$otp) {
            $otp = $mail->otp;
            return true;
        });

        $this->assertNotNull($otp);

        $verified = $this->postJson('/api/setup/verify-email', [
            'email' => $email,
            'otp' => $otp,
        ])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.verified', true);

        $verificationToken = $verified->json('data.verification_token');

        $this->assertIsString($verificationToken);
        $this->assertSame(64, strlen($verificationToken));

        $this->postJson('/api/setup/super-admin', [
            'name' => 'Initial Administrator',
            'email' => $email,
            'password' => 'SecureDemoPassword123!',
            'password_confirmation' => 'SecureDemoPassword123!',
            'verification_token' => $verificationToken,
        ])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Super Admin account created successfully.')
            ->assertJsonStructure([
                'data' => [
                    'token',
                    'user' => [
                        'id',
                        'name',
                        'email',
                    ],
                ],
            ]);

        $user = User::where('email', $email)->firstOrFail();

        $this->assertTrue($user->hasRole('Super Admin'));
        $this->assertDatabaseMissing('email_verifications', [
            'email' => $email,
        ]);

        $cacheKey = 'setup_email_verified:' . hash('sha256', $email);
        $this->assertFalse(Cache::has($cacheKey));

        $this->postJson('/api/setup/super-admin', [
            'name' => 'Another Administrator',
            'email' => 'another-admin@example.com',
            'password' => 'SecureDemoPassword123!',
            'password_confirmation' => 'SecureDemoPassword123!',
            'verification_token' => str_repeat('a', 64),
        ])->assertForbidden();
    }

    public function test_setup_rejects_invalid_email_verification_code(): void
    {
        $email = 'invalid-otp@example.com';

        $this->postJson('/api/setup/send-verification', [
            'email' => $email,
        ])->assertOk();

        $this->postJson('/api/setup/verify-email', [
            'email' => $email,
            'otp' => '000000',
        ])->assertStatus(422);

        $this->assertDatabaseHas('email_verifications', [
            'email' => $email,
            'attempts' => 1,
        ]);

        $this->assertFalse(Cache::has(
            'setup_email_verified:' . hash('sha256', $email)
        ));
    }

    public function test_setup_is_blocked_when_a_super_admin_already_exists(): void
    {
        $existingAdmin = User::factory()->create([
            'email' => 'existing-admin@example.com',
        ]);

        $existingAdmin->assignRole(
            Role::where('name', 'Super Admin')->firstOrFail()
        );

        $this->getJson('/api/setup/status')
            ->assertOk()
            ->assertJsonPath('data.setup_required', false);

        $this->postJson('/api/setup/send-verification', [
            'email' => 'another-admin@example.com',
        ])->assertForbidden();

        $this->postJson('/api/setup/verify-email', [
            'email' => 'another-admin@example.com',
            'otp' => '123456',
        ])->assertForbidden();

        $this->postJson('/api/setup/super-admin', [])
            ->assertForbidden();

        $this->assertDatabaseCount('users', 1);
    }
}
