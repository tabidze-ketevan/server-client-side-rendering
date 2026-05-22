@php
    $id          = $props['id']          ?? null;
    $title       = $props['title']       ?? '';
    $description = $props['description'] ?? '';
    $category    = $props['category']    ?? '';
    $brand       = $props['brand']       ?? '';
    $model       = $props['model']       ?? '';
    $price       = $props['price']       ?? 0;
    $discount    = $props['discount']    ?? 0;
    $rating      = $props['rating']      ?? 0;
    $tags        = $props['tags']        ?? [];
    $images      = $props['images']      ?? [];
    $thumbnail   = $props['thumbnail']   ?? '';
    $withGifts   = $props['withGifts']   ?? false;
    $isNew       = $props['isNew']       ?? false;

    $hasDiscount     = (float) $discount > 0;
    $safeBrand       = trim($brand) ?: 'Unbranded';
    $safeModel       = trim($model);
    $safeRating      = number_format((float) $rating, 1);
    $safePrice       = (float) $price;
    $safeImages      = is_array($images) ? $images : [];
    $safeTags        = is_array($tags)   ? $tags   : [];
    $discountedPrice = $hasDiscount
        ? number_format($safePrice - ($safePrice * (float) $discount / 100), 2)
        : null;
@endphp

<article
    class="component product-card"
    data-id="{{ $id }}"
    data-category="{{ $category }}"
    data-brand="{{ $safeBrand }}"
>
    <div class="component-inner">

        {{-- Header / Media --}}
        <header class="component-head">
            <div class="component-graphic product-media">

                {{-- Badges --}}
                <div class="product-badges">
                    @if ($isNew)
                        <span class="badge badge-new">New</span>
                    @endif
                    @if ($withGifts)
                        <span class="badge badge-gift">With Gifts</span>
                    @endif
                    @if ($hasDiscount)
                        <span class="badge badge-discount">-{{ round($discount) }}%</span>
                    @endif
                </div>

                {{-- Thumbnail --}}
                <div class="product-thumbnail">
                    <img src="{{ $thumbnail }}" alt="{{ $title }}" />
                </div>

                {{-- Gallery --}}
                @if (!empty($safeImages))
                    <div class="product-gallery">
                        @foreach ($safeImages as $src)
                            <button class="gallery-thumb" type="button">
                                <img src="{{ $src }}" alt="{{ $title }}" />
                            </button>
                        @endforeach
                    </div>
                @endif

            </div>
        </header>

        {{-- Body --}}
        <main class="component-body">
            <div class="component-holder product-content">

                {{-- Meta --}}
                <div class="product-meta">
                    <span class="product-category">{{ $category }}</span>
                    <span class="product-brand">{{ $safeBrand }}</span>
                    @if ($safeModel)
                        <span class="product-model">{{ $safeModel }}</span>
                    @endif
                </div>

                {{-- Title --}}
                <div class="product-header">
                    <h3 class="product-title">{{ $title }}</h3>
                    <div class="product-rating" aria-label="Rating {{ $safeRating }} out of 5">
                        <span class="rating-value">{{ $safeRating }}</span>
                        <span class="rating-max">/ 5</span>
                    </div>
                </div>

                {{-- Description --}}
                <div class="product-description">
                    <p>{{ $description }}</p>
                </div>

                {{-- Tags --}}
                @if (!empty($safeTags))
                    <div class="product-tags">
                        @foreach ($safeTags as $tag)
                            <span class="tag">{{ $tag }}</span>
                        @endforeach
                    </div>
                @endif

                {{-- Pricing --}}
                <div class="product-pricing">
                    <div class="price-block">
                        @if ($hasDiscount)
                            <span class="price-original">${{ number_format($safePrice, 2) }}</span>
                            <span class="price-current">${{ $discountedPrice }}</span>
                            <span class="price-discount">Save {{ round($discount) }}%</span>
                        @else
                            <span class="price-current">${{ number_format($safePrice, 2) }}</span>
                        @endif
                    </div>
                </div>

                {{-- Actions --}}
                <div class="product-actions">
                    <button class="btn btn-primary" type="button">Add to Cart</button>
                    <button class="btn btn-secondary" type="button">View Details</button>
                </div>

            </div>
        </main>

    </div>
</article>