<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('pages.server-side');
});

Route::get('/client-side', function () {
    return view('pages.client-side');
});