@extends('layouts.master')

@section('title', 'Server Side Layout Concept')

@section('style')
<style></style>

@endsection

@section('content')
<section class="wrapper" data-block="section" data-content="products">
      <div class="container" data-block="container">
        <div class="headers" data-block="headers">
          <h2 class="section-title">
            Products/category/<span class="category" data-category="beauty">beauty</span>
          </h2>
        </div>
        <div class="row" data-block="row" data-category="beauty">
            @foreach ($beautyProducts as $product)
                <div class="col" data-category="beauty">
                    @include('components.product-component', ['props' => $product])
                </div>
            @endforeach
        </div>
      </div>
    </section>
@endsection

@section('script') 
<script></script>

@endsection