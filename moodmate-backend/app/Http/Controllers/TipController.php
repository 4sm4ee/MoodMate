<?php

namespace App\Http\Controllers;

use App\Models\Tip;
use Illuminate\Http\Request;

class TipController extends Controller {
    public function random() {
        $tip = Tip::inRandomOrder()->first();
        return response()->json($tip ? $tip->content : 'Faites une promenade de 10 minutes');
    }
}