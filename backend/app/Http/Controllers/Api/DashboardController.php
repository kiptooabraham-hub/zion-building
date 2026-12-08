<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BlogResource;
use App\Models\Blog;
use App\Models\Contact;
use App\Models\Gallery;
use App\Models\Project;
use App\Models\Quote;
use App\Models\Service;
use App\Models\Testimonial;
use App\Models\User;

class DashboardController extends Controller
{
    /**
     * Main dashboard endpoint.
     */
    public function index()
    {
        return response()->json([
            'success' => true,

            'data' => [
                'stats' => $this->stats(),

                'latest_projects' => Project::query()
                    ->latest()
                    ->take(5)
                    ->get([
                        'id',
                        'title',
                        'location',
                        'status',
                        'cover_image',
                        'created_at',
                    ]),

                'latest_quotes' => Quote::query()
    ->latest()
    ->take(5)
    ->get([
        'id',
        'name',
        'email',
        'phone',
        'service',
        'location',
        'status',
        'created_at',
    ]),

                'latest_contacts' => Contact::query()
                    ->latest()
                    ->take(5)
                    ->get([
                        'id',
                        'name',
                        'email',
                        'phone',
                        'subject',
                        'message',
                        'is_read',
                        'created_at',
                    ]),

                'latest_posts' => BlogResource::collection(
                    Blog::query()
                        ->with('category')
                        ->latest()
                        ->take(5)
                        ->get()
                ),
            ],
        ]);
    }

    /**
     * Dashboard statistics endpoint.
     */
    public function dashboardStats()
    {
        return response()->json([
            'success' => true,
            'data' => $this->stats(),
        ]);
    }

    /**
     * Dashboard counters.
     */
    private function stats(): array
    {
        return [
            'services' => Service::count(),
            'projects' => Project::count(),
            'gallery' => Gallery::count(),
            'contacts' => Contact::count(),
            'quotes' => Quote::count(),
            'testimonials' => Testimonial::count(),
            'posts' => Blog::count(),
            'users' => User::count(),
        ];
    }
}