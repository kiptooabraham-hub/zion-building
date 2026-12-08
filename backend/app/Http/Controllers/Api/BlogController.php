<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BlogRequest;
use App\Http\Resources\BlogResource;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BlogController extends Controller
{
    /**
     * List Blogs
     *
     * Admin endpoint.
     * Returns both Draft and Published posts.
     */
    public function index(Request $request)
    {
        $query = Blog::with('category');

        // Search by title
        if ($request->filled('search')) {
            $query->where(
                'title',
                'like',
                '%' . $request->search . '%'
            );
        }

        // Filter by status
        if ($request->filled('status')) {
            $query->where(
                'status',
                $request->status
            );
        }

        $blogs = $query
            ->latest()
            ->paginate(10);

        return BlogResource::collection($blogs);
    }

    /**
     * Store Blog
     *
     * Admin endpoint.
     */
    public function store(BlogRequest $request)
    {
        $data = $request->validated();

        // Generate slug from title
        $data['slug'] = Str::slug($data['title']);

        // Upload cover image
        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $request
                ->file('cover_image')
                ->store('blogs', 'public');
        }

        $blog = Blog::create($data);

        // Load category for resource response
        $blog->load('category');

        return new BlogResource($blog);
    }

    /**
     * Show Blog
     *
     * Admin endpoint.
     */
    public function show(Blog $blog)
    {
        return new BlogResource(
            $blog->load('category')
        );
    }

    /**
     * Update Blog
     *
     * Admin endpoint.
     */
    public function update(
        BlogRequest $request,
        Blog $blog
    ) {
        $data = $request->validated();

        // Regenerate slug from title
        $data['slug'] = Str::slug($data['title']);

        // Replace cover image if a new one was uploaded
        if ($request->hasFile('cover_image')) {

            if ($blog->cover_image) {
                Storage::disk('public')
                    ->delete($blog->cover_image);
            }

            $data['cover_image'] = $request
                ->file('cover_image')
                ->store('blogs', 'public');
        }

        $blog->update($data);

        // Load category for resource response
        $blog->load('category');

        return new BlogResource($blog);
    }

    /**
     * Delete Blog
     *
     * Admin endpoint.
     */
    public function destroy(Blog $blog)
    {
        // Delete cover image
        if ($blog->cover_image) {
            Storage::disk('public')
                ->delete($blog->cover_image);
        }

        // Delete blog
        $blog->delete();

        return response()->json([
            'message' => 'Blog deleted successfully.'
        ]);
    }

    /**
     * Public Blog Listing
     *
     * Returns Published blogs only.
     */
    public function publicIndex(Request $request)
    {
        $query = Blog::with('category')
            ->where('status', 'Published');

        // Search published blogs
        if ($request->filled('search')) {
            $query->where(
                'title',
                'like',
                '%' . $request->search . '%'
            );
        }

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where(
                'category_id',
                $request->category_id
            );
        }

        $blogs = $query
            ->latest()
            ->paginate(9);

        return BlogResource::collection($blogs);
    }

    /**
     * Public Blog Details
     *
     * Only Published blogs can be viewed publicly.
     *
     * The Blog model should use slug-based
     * route model binding.
     */
    public function publicShow(Blog $blog)
{
    abort_unless(
        $blog->status === 'Published',
        404
    );

    $blog->load('category');

    $relatedBlogs = Blog::with('category')
        ->where('status', 'Published')
        ->where('id', '!=', $blog->id)
        ->when(
            $blog->category_id,
            function ($query) use ($blog) {
                $query->where(
                    'category_id',
                    $blog->category_id
                );
            }
        )
        ->latest()
        ->take(3)
        ->get();

    return response()->json([
        'data' => [
            'blog' => new BlogResource($blog),
            'related' => BlogResource::collection(
                $relatedBlogs
            ),
        ],
    ]);
}
}