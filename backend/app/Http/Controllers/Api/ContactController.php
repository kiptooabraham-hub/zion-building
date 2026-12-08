<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Http\Resources\ContactResource;
use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Display all contact messages
     */
    public function index(Request $request)
    {
        $query = Contact::query();

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        if ($request->filled('search')) {

            $query->where(function ($q) use ($request) {

                $q->where('name', 'like', "%{$request->search}%")
    ->orWhere('email', 'like', "%{$request->search}%")
    ->orWhere('subject', 'like', "%{$request->search}%")
    ->orWhere('message', 'like', "%{$request->search}%");

            });

        }

        /*
        |--------------------------------------------------------------------------
        | Filter Read / Unread
        |--------------------------------------------------------------------------
        */

        if ($request->filled('status')) {

            if ($request->status === 'read') {

                $query->where('is_read', true);

            }

            if ($request->status === 'unread') {

                $query->where('is_read', false);

            }

        }

        $contacts = $query
            ->latest()
            ->paginate(15);

        return ContactResource::collection($contacts);
    }

    /**
     * Public Website Contact Form
     */
    public function store(ContactRequest $request)
    {
        $contact = Contact::create(

            $request->validated()

        );

        return response()->json([

            'success' => true,

            'message' => 'Your message has been sent successfully.',

            'data' => new ContactResource($contact),

        ], 201);
    }

    /**
     * Show a single message
     */
    public function show(Contact $contact)
    {
        if (!$contact->is_read) {

            $contact->update([

                'is_read' => true,

            ]);

        }

        return new ContactResource(

            $contact->fresh()

        );
    }

    /**
     * Toggle Read / Unread
     */
    public function update(Request $request, Contact $contact)
    {
        $contact->update([

            'is_read' => !$contact->is_read,

        ]);

        return response()->json([

            'success' => true,

            'message' => 'Message status updated.',

            'data' => new ContactResource($contact),

        ]);
    }

    /**
     * Delete Message
     */
    public function destroy(Contact $contact)
    {
        $contact->delete();

        return response()->json([

            'success' => true,

            'message' => 'Message deleted successfully.',

        ]);
    }
}