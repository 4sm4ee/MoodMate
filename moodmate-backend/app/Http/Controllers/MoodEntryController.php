<?php

namespace App\Http\Controllers;

use App\Models\MoodEntry;
use Illuminate\Http\Request;

class MoodEntryController extends Controller {
    public function index(Request $request) {
        $moods = MoodEntry::where('user_id', $request->user()->id)->get();
        return response()->json($moods);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'date' => 'required|date|unique:mood_entries,date,NULL,id,user_id,' . $request->user()->id,
            'mood' => 'required|in:happy,neutral,sad',
            'note' => 'nullable|string',
        ]);

        $moodEntry = MoodEntry::create([
            'user_id' => $request->user()->id,
            'date' => $validated['date'],
            'mood' => $validated['mood'],
            'note' => $validated['note'],
        ]);

        return response()->json($moodEntry, 201);
    }
}