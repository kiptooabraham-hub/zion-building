<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogCategoryController extends Controller
{
    public function index()
    {
        return BlogCategory::orderBy('name')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'=>'required|max:255'
        ]);

        return BlogCategory::create([
            'name'=>$request->name,
            'slug'=>Str::slug($request->name),
        ]);
    }

    public function update(
        Request $request,
        BlogCategory $blogCategory
    )
    {
        $request->validate([
            'name'=>'required|max:255'
        ]);

        $blogCategory->update([
            'name'=>$request->name,
            'slug'=>Str::slug($request->name),
        ]);

        return $blogCategory;
    }

    public function destroy(
        BlogCategory $blogCategory
    )
    {
        $blogCategory->delete();

        return response()->json([
            'message'=>'Category deleted.'
        ]);
    }
}