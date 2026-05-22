<?php

use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return view('pages.home');
    });


Route::get('/', function () {
    $database = config('storage');

    ['products' => $products,] =  $database;
    $beautyProducts = array_filter($products, function($product) {
        return $product['category'] == 'beauty';
    });
 return view('pages.server-side', compact('beautyProducts'));
    return view('pages.server-side', compact('beautyProducts'));
});

Route::get('/client-side', function () {
    return view('pages.client-side');
});

