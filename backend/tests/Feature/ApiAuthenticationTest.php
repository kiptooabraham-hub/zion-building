<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class ApiAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    /**
     * User can log in through the API.
     */
    public function test_user_can_login_through_api(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Login successful.')
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'token',
                    'user',
                ],
            ]);
    }

    /**
     * User cannot log in with an invalid password.
     */
    public function test_user_cannot_login_with_invalid_password(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'wrong-password',
        ]);

        $response
            ->assertStatus(401)
            ->assertJsonPath('success', false)
            ->assertJsonPath(
                'message',
                'Invalid email or password.'
            );
    }

    /**
     * /api/me requires authentication.
     */
    public function test_me_requires_authentication(): void
    {
        $response = $this->getJson('/api/me');

        $response->assertUnauthorized();
    }

    /**
     * An authenticated user can view their own profile.
     */
    public function test_authenticated_user_can_view_me(): void
    {
        $user = User::factory()->create();

        $token = $user
            ->createToken('test-token')
            ->plainTextToken;

        $response = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $response
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.email', $user->email);
    }

    /**
     * Logging out deletes the current Sanctum access token.
     */
    public function test_user_can_logout(): void
    {
        $user = User::factory()->create();

        $createdToken = $user->createToken('test-token');

        $token = $createdToken->plainTextToken;
        $tokenId = $createdToken->accessToken->id;

        /*
         * Confirm token exists.
         */
        $this->assertDatabaseHas(
            'personal_access_tokens',
            [
                'id' => $tokenId,
            ]
        );

        /*
         * Confirm token works before logout.
         */
        $beforeLogout = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $beforeLogout
            ->assertOk()
            ->assertJsonPath(
                'data.id',
                $user->id
            );

        /*
         * Perform logout.
         */
        $logout = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->postJson('/api/logout');

        $logout
            ->assertOk()
            ->assertJsonPath(
                'success',
                true
            )
            ->assertJsonPath(
                'message',
                'Logged out successfully.'
            );

        /*
         * Confirm the token was deleted.
         */
        $this->assertDatabaseMissing(
            'personal_access_tokens',
            [
                'id' => $tokenId,
            ]
        );

        /*
         * Reset Laravel's cached authentication guards.
         *
         * This is important because multiple requests are made
         * within the same PHPUnit test process.
         */
        Auth::forgetGuards();

        /*
         * The deleted token must no longer authenticate.
         */
        $afterLogout = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $afterLogout->assertUnauthorized();
    }

    /**
     * Invalid login attempts are rate limited.
     */
    public function test_invalid_login_attempts_are_rate_limited(): void
    {
        $email = 'admin@example.com';
        $ip = '127.0.0.1';

        /*
         * Clear any previous rate-limit state.
         */
        RateLimiter::clear(
            $email . '|' . $ip
        );

        User::factory()->create([
            'email' => $email,
            'password' => 'password',
        ]);

        /*
         * Five invalid attempts should be allowed.
         */
        for ($i = 0; $i < 5; $i++) {
            $this
                ->postJson('/api/login', [
                    'email' => $email,
                    'password' => 'wrong-password',
                ])
                ->assertStatus(401);
        }

        /*
         * The next attempt should be rate limited.
         */
        $response = $this->postJson('/api/login', [
            'email' => $email,
            'password' => 'password',
        ]);

        $response->assertStatus(429);
    }

    /**
     * Successful login returns a valid Sanctum token.
     */
    public function test_successful_login_returns_a_valid_sanctum_token(): void
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        /*
         * Login.
         */
        $login = $this->postJson('/api/login', [
            'email' => 'admin@example.com',
            'password' => 'password',
        ]);

        $login->assertOk();

        /*
         * Extract token.
         */
        $token = $login->json('data.token');

        $this->assertNotEmpty($token);

        /*
         * Use the token against /api/me.
         */
        $response = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $response
            ->assertOk()
            ->assertJsonPath(
                'data.id',
                $user->id
            )
            ->assertJsonPath(
                'data.email',
                $user->email
            );
    }

    /**
     * A deleted Sanctum token cannot authenticate.
     */
    public function test_deleted_token_cannot_authenticate(): void
    {
        $user = User::factory()->create();

        $createdToken = $user->createToken(
            'delete-test'
        );

        $token = $createdToken->plainTextToken;
        $tokenId = $createdToken->accessToken->id;

        /*
         * Confirm token exists.
         */
        $this->assertDatabaseHas(
            'personal_access_tokens',
            [
                'id' => $tokenId,
            ]
        );

        /*
         * Confirm token works before deletion.
         */
        $beforeDelete = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $beforeDelete
            ->assertOk()
            ->assertJsonPath(
                'data.id',
                $user->id
            );

        /*
         * Delete the token directly.
         */
        $createdToken->accessToken->delete();

        /*
         * Confirm token no longer exists in the database.
         */
        $this->assertDatabaseMissing(
            'personal_access_tokens',
            [
                'id' => $tokenId,
            ]
        );

        /*
         * Confirm Sanctum cannot resolve the deleted token.
         */
        $this->assertNull(
            \Laravel\Sanctum\PersonalAccessToken::findToken(
                $token
            )
        );

        /*
         * Reset cached authentication guards.
         */
        Auth::forgetGuards();

        /*
         * Deleted token must fail authentication.
         */
        $afterDelete = $this
            ->withHeader(
                'Authorization',
                'Bearer ' . $token
            )
            ->getJson('/api/me');

        $afterDelete->assertUnauthorized();
    }
}