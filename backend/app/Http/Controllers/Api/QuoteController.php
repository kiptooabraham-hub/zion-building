<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\QuoteRequest;
use App\Http\Resources\QuoteResource;
use App\Models\Quote;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class QuoteController extends Controller
{
    /**
     * List all quote requests.
     *
     * Admin only.
     */
    public function index(Request $request)
    {
        $query = Quote::query();

        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('service', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where(
                'status',
                $request->input('status')
            );
        }

        return QuoteResource::collection(
            $query
                ->latest()
                ->paginate(15)
        );
    }

    /**
     * Store a new quote request.
     *
     * Public endpoint.
     */
    public function store(QuoteRequest $request)
    {
        $data = $request->validated();

        $quote = Quote::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'],
            'service' => $data['service'],
            'location' => $data['location'],
            'description' => $data['description'],
            'status' => 'Pending',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Your quote request has been submitted successfully.',
            'data' => new QuoteResource($quote),
        ], 201);
    }

    /**
     * View a single quote.
     *
     * Admin only.
     */
    public function show(Quote $quote)
    {
        return response()->json([
            'success' => true,
            'data' => new QuoteResource($quote),
        ]);
    }

    /**
     * Update quote status.
     *
     * Admin only.
     */
    public function update(Request $request, Quote $quote)
    {
        $validated = $request->validate([
            'status' => [
                'required',
                'string',
                Rule::in([
                    'Pending',
                    'Contacted',
                    'Approved',
                    'Completed',
                    'Rejected',
                ]),
            ],
        ]);

        $quote->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Quote updated successfully.',
            'data' => new QuoteResource($quote->fresh()),
        ]);
    }

    /**
     * Delete a quote.
     *
     * Admin only.
     */
    public function destroy(Quote $quote)
    {
        $quote->delete();

        return response()->json([
            'success' => true,
            'message' => 'Quote deleted successfully.',
        ]);
    }
}
