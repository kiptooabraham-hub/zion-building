<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogCategoryController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\HeroSlideController;
use App\Http\Controllers\Api\ProjectCategoryController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\QuoteController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\UserController;


/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/


/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

Route::post(
    '/login',
    [AuthController::class, 'login']
)
    ->middleware('throttle:api-login')
    ->name('api.login');


/*
|--------------------------------------------------------------------------
| Initial Super Admin Setup
|--------------------------------------------------------------------------
*/

Route::get(
    '/setup/status',
    [AuthController::class, 'setupStatus']
)->name('setup.status');

Route::post(
    '/setup/super-admin',
    [AuthController::class, 'setupSuperAdmin']
)
    ->middleware('throttle:api-login')
    ->name('setup.super-admin');
Route::post(
    '/setup/send-verification',
    [AuthController::class, 'sendSetupVerification']
)
    ->middleware('throttle:api-login')
    ->name('setup.send-verification');

Route::post(
    '/setup/verify-email',
    [AuthController::class, 'verifySetupEmail']
)
    ->middleware('throttle:api-login')
    ->name('setup.verify-email');


/*
|--------------------------------------------------------------------------
| Website Settings
|--------------------------------------------------------------------------
*/

Route::get(
    '/settings',
    [SettingController::class, 'show']
)->name('settings.show');


/*
|--------------------------------------------------------------------------
| Contact Form
|--------------------------------------------------------------------------
*/

Route::post(
    '/contacts',
    [ContactController::class, 'store']
)->name('contacts.store');


/*
|--------------------------------------------------------------------------
| Quote Request
|--------------------------------------------------------------------------
*/

Route::post(
    '/quotes',
    [QuoteController::class, 'store']
)->name('quotes.store');


/*
|--------------------------------------------------------------------------
| PUBLIC WEBSITE CONTENT
|--------------------------------------------------------------------------
*/


/*
|--------------------------------------------------------------------------
| Home Page Slider
|--------------------------------------------------------------------------
|
| GET /api/hero-slides
|
| Returns only active slides ordered by display_order.
|
*/

Route::get(
    '/hero-slides',
    [HeroSlideController::class, 'index']
)->name('hero-slides.index');


/*
|--------------------------------------------------------------------------
| Services
|--------------------------------------------------------------------------
*/

Route::get(
    '/services',
    [ServiceController::class, 'index']
)->name('services.index');

Route::get(
    '/services/{service}',
    [ServiceController::class, 'show']
)->name('services.show');


/*
|--------------------------------------------------------------------------
| Project Categories
|--------------------------------------------------------------------------
*/

Route::get(
    '/project-categories',
    [ProjectCategoryController::class, 'index']
)->name('project-categories.index');


/*
|--------------------------------------------------------------------------
| Projects
|--------------------------------------------------------------------------
*/

Route::get(
    '/projects',
    [ProjectController::class, 'index']
)->name('projects.index');

Route::get(
    '/projects/{project}',
    [ProjectController::class, 'show']
)->name('projects.show');


/*
|--------------------------------------------------------------------------
| Gallery
|--------------------------------------------------------------------------
*/

Route::get(
    '/gallery',
    [GalleryController::class, 'index']
)->name('gallery.index');

Route::get(
    '/gallery/{gallery}',
    [GalleryController::class, 'show']
)->name('gallery.show');


/*
|--------------------------------------------------------------------------
| Testimonials
|--------------------------------------------------------------------------
*/

Route::get(
    '/testimonials',
    [TestimonialController::class, 'index']
)->name('testimonials.index');

Route::get(
    '/testimonials/featured',
    [TestimonialController::class, 'featured']
)->name('testimonials.featured');

Route::get(
    '/testimonials/{testimonial}',
    [TestimonialController::class, 'show']
)->name('testimonials.show');


/*
|--------------------------------------------------------------------------
| Public Blog
|--------------------------------------------------------------------------
*/

Route::get(
    '/public/blogs',
    [BlogController::class, 'publicIndex']
)->name('public.blogs.index');

Route::get(
    '/public/blogs/{blog:slug}',
    [BlogController::class, 'publicShow']
)->name('public.blogs.show');


/*
|--------------------------------------------------------------------------
| Public Blog Categories
|--------------------------------------------------------------------------
*/

Route::get(
    '/blog-categories',
    [BlogCategoryController::class, 'index']
)->name('blog-categories.index');


/*
|--------------------------------------------------------------------------
| AUTHENTICATED ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {


    /*
    |--------------------------------------------------------------------------
    | Authentication
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/me',
        [AuthController::class, 'me']
    )->name('me');

    Route::post(
        '/logout',
        [AuthController::class, 'logout']
    )->name('api.logout');


    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/dashboard',
        [DashboardController::class, 'index']
    )->name('dashboard');

    Route::get(
        '/admin/stats',
        [DashboardController::class, 'dashboardStats']
    )->name('admin.stats');


    /*
    |--------------------------------------------------------------------------
    | Settings Management
    |--------------------------------------------------------------------------
    |
    | permission:manage settings
    |
    */

    Route::post(
        '/settings',
        [SettingController::class, 'update']
    )
        ->middleware('permission:manage settings')
        ->name('settings.update');


    /*
    |--------------------------------------------------------------------------
    | Users Management
    |--------------------------------------------------------------------------
    |
    | permission:manage users
    |
    */

    Route::apiResource(
        'users',
        UserController::class
    )
        ->middleware('permission:manage users');


    /*
    |--------------------------------------------------------------------------
    | Home Page Slider Management
    |--------------------------------------------------------------------------
    |
    | permission:manage hero slides
    |
    */


    /*
    |--------------------------------------------------------------------------
    | Slider List
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/admin/hero-slides',
        [HeroSlideController::class, 'adminIndex']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.index');


    /*
    |--------------------------------------------------------------------------
    | Create Slider
    |--------------------------------------------------------------------------
    */

    Route::post(
        '/admin/hero-slides',
        [HeroSlideController::class, 'store']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.store');


    /*
    |--------------------------------------------------------------------------
    | Reorder Sliders
    |--------------------------------------------------------------------------
    |
    | IMPORTANT:
    | This route must appear before /{heroSlide}.
    |
    | PUT /api/admin/hero-slides/reorder
    |
    */

    Route::put(
        '/admin/hero-slides/reorder',
        [HeroSlideController::class, 'reorder']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.reorder');


    /*
    |--------------------------------------------------------------------------
    | Show Slider
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/admin/hero-slides/{heroSlide}',
        [HeroSlideController::class, 'show']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.show');


    /*
    |--------------------------------------------------------------------------
    | Update Slider
    |--------------------------------------------------------------------------
    */

    Route::put(
        '/admin/hero-slides/{heroSlide}',
        [HeroSlideController::class, 'update']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.update');

    Route::patch(
        '/admin/hero-slides/{heroSlide}',
        [HeroSlideController::class, 'update']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.patch');


    /*
    |--------------------------------------------------------------------------
    | Delete Slider
    |--------------------------------------------------------------------------
    */

    Route::delete(
        '/admin/hero-slides/{heroSlide}',
        [HeroSlideController::class, 'destroy']
    )
        ->middleware('permission:manage hero slides')
        ->name('admin.hero-slides.destroy');


    /*
    |--------------------------------------------------------------------------
    | Services Management
    |--------------------------------------------------------------------------
    |
    | permission:manage services
    |
    */

    Route::post(
        '/services',
        [ServiceController::class, 'store']
    )
        ->middleware('permission:manage services')
        ->name('services.store');

    Route::put(
        '/services/{service}',
        [ServiceController::class, 'update']
    )
        ->middleware('permission:manage services')
        ->name('services.update');

    Route::patch(
        '/services/{service}',
        [ServiceController::class, 'update']
    )
        ->middleware('permission:manage services')
        ->name('services.patch');

    Route::delete(
        '/services/{service}',
        [ServiceController::class, 'destroy']
    )
        ->middleware('permission:manage services')
        ->name('services.destroy');


    /*
    |--------------------------------------------------------------------------
    | Projects Management
    |--------------------------------------------------------------------------
    |
    | permission:manage projects
    |
    */

    Route::post(
        '/projects',
        [ProjectController::class, 'store']
    )
        ->middleware('permission:manage projects')
        ->name('projects.store');

    Route::put(
        '/projects/{project}',
        [ProjectController::class, 'update']
    )
        ->middleware('permission:manage projects')
        ->name('projects.update');

    Route::patch(
        '/projects/{project}',
        [ProjectController::class, 'update']
    )
        ->middleware('permission:manage projects')
        ->name('projects.patch');

    Route::delete(
        '/projects/{project}',
        [ProjectController::class, 'destroy']
    )
        ->middleware('permission:manage projects')
        ->name('projects.destroy');


    /*
    |--------------------------------------------------------------------------
    | Gallery Management
    |--------------------------------------------------------------------------
    |
    | permission:manage gallery
    |
    | IMPORTANT:
    | The bulk route is registered before dynamic gallery routes.
    |
    */

    Route::post(
        '/gallery',
        [GalleryController::class, 'store']
    )
        ->middleware('permission:manage gallery')
        ->name('gallery.store');

    Route::post(
        '/gallery/bulk',
        [GalleryController::class, 'bulkStore']
    )
        ->middleware('permission:manage gallery')
        ->name('gallery.bulk');

    Route::put(
        '/gallery/{gallery}',
        [GalleryController::class, 'update']
    )
        ->middleware('permission:manage gallery')
        ->name('gallery.update');

    Route::patch(
        '/gallery/{gallery}',
        [GalleryController::class, 'update']
    )
        ->middleware('permission:manage gallery')
        ->name('gallery.patch');

    Route::delete(
        '/gallery/{gallery}',
        [GalleryController::class, 'destroy']
    )
        ->middleware('permission:manage gallery')
        ->name('gallery.destroy');


    /*
    |--------------------------------------------------------------------------
    | Testimonials Management
    |--------------------------------------------------------------------------
    |
    | permission:manage testimonials
    |
    */

    Route::post(
        '/testimonials',
        [TestimonialController::class, 'store']
    )
        ->middleware('permission:manage testimonials')
        ->name('testimonials.store');

    Route::put(
        '/testimonials/{testimonial}',
        [TestimonialController::class, 'update']
    )
        ->middleware('permission:manage testimonials')
        ->name('testimonials.update');

    Route::patch(
        '/testimonials/{testimonial}',
        [TestimonialController::class, 'update']
    )
        ->middleware('permission:manage testimonials')
        ->name('testimonials.patch');

    Route::delete(
        '/testimonials/{testimonial}',
        [TestimonialController::class, 'destroy']
    )
        ->middleware('permission:manage testimonials')
        ->name('testimonials.destroy');


    /*
    |--------------------------------------------------------------------------
    | Blog Management
    |--------------------------------------------------------------------------
    |
    | permission:manage blog
    |
    */

    Route::get(
        '/blog',
        [BlogController::class, 'index']
    )
        ->middleware('permission:manage blog')
        ->name('blog.index');

    Route::get(
        '/blog/{blog}',
        [BlogController::class, 'show']
    )
        ->middleware('permission:manage blog')
        ->name('blog.show');

    Route::post(
        '/blog',
        [BlogController::class, 'store']
    )
        ->middleware('permission:manage blog')
        ->name('blog.store');

    Route::put(
        '/blog/{blog}',
        [BlogController::class, 'update']
    )
        ->middleware('permission:manage blog')
        ->name('blog.update');

    Route::patch(
        '/blog/{blog}',
        [BlogController::class, 'update']
    )
        ->middleware('permission:manage blog')
        ->name('blog.patch');

    Route::delete(
        '/blog/{blog}',
        [BlogController::class, 'destroy']
    )
        ->middleware('permission:manage blog')
        ->name('blog.destroy');


    /*
    |--------------------------------------------------------------------------
    | Contact Messages Management
    |--------------------------------------------------------------------------
    |
    | permission:manage contacts
    |
    */

    Route::get(
        '/contacts',
        [ContactController::class, 'index']
    )
        ->middleware('permission:manage contacts')
        ->name('contacts.index');

    Route::get(
        '/contacts/{contact}',
        [ContactController::class, 'show']
    )
        ->middleware('permission:manage contacts')
        ->name('contacts.show');

    Route::put(
        '/contacts/{contact}',
        [ContactController::class, 'update']
    )
        ->middleware('permission:manage contacts')
        ->name('contacts.update');

    Route::patch(
        '/contacts/{contact}',
        [ContactController::class, 'update']
    )
        ->middleware('permission:manage contacts')
        ->name('contacts.patch');

    Route::delete(
        '/contacts/{contact}',
        [ContactController::class, 'destroy']
    )
        ->middleware('permission:manage contacts')
        ->name('contacts.destroy');


    /*
    |--------------------------------------------------------------------------
    | Quote Management
    |--------------------------------------------------------------------------
    |
    | permission:manage quotes
    |
    */

    Route::get(
        '/quotes',
        [QuoteController::class, 'index']
    )
        ->middleware('permission:manage quotes')
        ->name('quotes.index');

    Route::get(
        '/quotes/{quote}',
        [QuoteController::class, 'show']
    )
        ->middleware('permission:manage quotes')
        ->name('quotes.show');

    Route::put(
        '/quotes/{quote}',
        [QuoteController::class, 'update']
    )
        ->middleware('permission:manage quotes')
        ->name('quotes.update');

    Route::patch(
        '/quotes/{quote}',
        [QuoteController::class, 'update']
    )
        ->middleware('permission:manage quotes')
        ->name('quotes.patch');

    Route::delete(
        '/quotes/{quote}',
        [QuoteController::class, 'destroy']
    )
        ->middleware('permission:manage quotes')
        ->name('quotes.destroy');

});