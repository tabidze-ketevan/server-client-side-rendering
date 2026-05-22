/**
 * Represents a product item.
 *
 * @typedef {Object} Product
 * @property {number} id - Unique product identifier
 * @property {string} title - Product name/title
 * @property {string} description - Detailed product description
 * @property {string} category - Product category (e.g. "beauty")
 * @property {string} brand - Brand name
 * @property {string} model - Model identifier (can be empty)
 * @property {number} price - Current price
 * @property {number} discount - Discount percent (0 means no discount)
 * @property {number} rating - Product rating (0-5 scale)
 * @property {string[]} tags - List of tags
 * @property {string[]} images - Array of product image URLs
 * @property {string} thumbnail - Thumbnail image URL
 * @property {boolean} withGifts - Indicates if product includes gifts
 * @property {boolean} isNew - Indicates if product is new
 */

/**
 * Creates one product card as an HTML string.
 *
 * Beginner flow:
 * 1) Read values from `props`
 * 2) Compute pricing UI (discounted or normal)
 * 3) Build optional blocks (badges, discount tag, hashtags)
 * 4) Return one final template string
 *
 * @param {Product} props - Product data object
 * @returns {string} Template string for one product card
 */

function ProductComponent(props) {
    const {
        id,
        title,
        description,
        category,
        brand,
        model,
        price,
        discount,
        rating,
        tags,
        thumbnail,
        images,
        withGifts,
        isNew,
    } = props;

    /* ── Derived values ── */

    const hasDiscount = Number(discount) > 0;
    const safeBrand = (brand || "").trim() || "Unbranded";
    const safeModel = (model || "").trim();
    const safeRating = Number(rating || 0).toFixed(1);
    const safePrice = Number(price || 0);
    const safeImages = Array.isArray(images) ? images : [];
    const safeTags = Array.isArray(tags) ? tags : [];

    const discountedPrice = hasDiscount
        ? (safePrice - (safePrice * Number(discount)) / 100).toFixed(2)
        : null;

    /* ── Badges ── */

    const badgesHtml = [
        isNew ? `<span class="badge badge-new">New</span>` : "",
        withGifts ? `<span class="badge badge-gift">With Gifts</span>` : "",
        hasDiscount
            ? `<span class="badge badge-discount">-${Number(discount).toFixed(0)}%</span>`
            : "",
    ]
        .filter(Boolean)
        .join("");

    /* ── Gallery thumbs ── */

    const galleryHtml = safeImages
        .map(
            (src) =>
                `<button class="gallery-thumb" type="button">
           <img src="${src}" alt="${title}" />
         </button>`,
        )
        .join("");

    /* ── Tags ── */

    const tagsHtml = safeTags
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join("");

    /* ── Pricing ── */

    const pricingHtml = hasDiscount
        ? `<div class="price-block">
         <span class="price-original">$${safePrice.toFixed(2)}</span>
         <span class="price-current">$${discountedPrice}</span>
         <span class="price-discount">Save ${Number(discount).toFixed(0)}%</span>
       </div>`
        : `<div class="price-block">
         <span class="price-current">$${safePrice.toFixed(2)}</span>
       </div>`;

    /* ── Template ── */

    return /* html */ `
     <article
       class="component product-card"
       data-id="${id}"
       data-category="${category}"
       data-brand="${safeBrand}"
     >
       <div class="component-inner">

         <!-- Header / Media -->
         <header class="component-head">
           <div class="component-graphic product-media">

             <div class="product-badges">
               ${badgesHtml}
             </div>

             <div class="product-thumbnail">
               <img src="${thumbnail}" alt="${title}" />
             </div>

             ${
                 galleryHtml
                     ? `<div class="product-gallery">${galleryHtml}</div>`
                     : ""
             }

           </div>
         </header>

         <!-- Body -->
         <main class="component-body">
           <div class="component-holder product-content">

             <!-- Meta -->
             <div class="product-meta">
               <span class="product-category">${category}</span>
               <span class="product-brand">${safeBrand}</span>
               ${
                   safeModel
                       ? `<span class="product-model">${safeModel}</span>`
                       : ""
               }
             </div>

             <!-- Title -->
             <div class="product-header">
               <h3 class="product-title">${title}</h3>
               <div class="product-rating" aria-label="Rating ${safeRating} out of 5">
                 <span class="rating-value">${safeRating}</span>
                 <span class="rating-max">/ 5</span>
               </div>
             </div>

             <!-- Description -->
             <div class="product-description">
               <p>${description}</p>
             </div>

             <!-- Tags -->
             ${tagsHtml ? `<div class="product-tags">${tagsHtml}</div>` : ""}

             <!-- Pricing -->
             <div class="product-pricing">
               ${pricingHtml}
             </div>

             <!-- Actions -->
             <div class="product-actions">
               <button class="btn btn-primary" type="button">Add to Cart</button>
               <button class="btn btn-secondary" type="button">View Details</button>
             </div>

           </div>
         </main>

       </div>
     </article>
   `;
}

/**
 * Creates an HTML tag as a string.
 *
 * @param {string}   tag          - The HTML tag name (e.g. "div", "img", "button").
 * @param {string[]} classes      - A list of CSS class names to apply (e.g. ["btn", "btn-primary"]).
 * @param {Array}    attributes   - A list of [name, value] pairs for extra attributes
 *                                  (e.g. [["id", "myDiv"], ["data-active", "true"]]).
 * @param {string}   slot         - The inner content/text to place between opening and closing tags.
 * @param {boolean}  isContainer  - If true, creates a tag with open+close (e.g. <div></div>).
 *                                  If false, creates a self-closing tag (e.g. <img />).
 *
 * @returns {string} The complete HTML tag as a plain string.
 *
 * @example
 * createHtmlTag("p", ["intro"], [["id", "para1"]], "Hello World")
 * // → <p class="intro" id="para1">Hello World</p>
 *
 * createHtmlTag("img", [], [["src", "photo.jpg"], ["alt", "A photo"]], "", false)
 * // → <img  src="photo.jpg" alt="A photo" />
 */
function createHtmlTag(
    tag,
    classes = [],
    attributes = [],
    slot = "",
    isContainer = true,
) {
    // We'll collect all the attributes (class, id, etc.) into this array,
    // then join them into a single string later.
    const htmlAttributes = [];

    // Only add the class attribute if at least one class name was provided.
    // classes.join(" ") turns ["btn", "primary"] into "btn primary".
    if (classes.length) htmlAttributes.push(`class="${classes.join(" ")}"`);

    // If extra attributes were passed in, convert each [name, value] pair
    // into the format: name="value", then add them to htmlAttributes.
    if (attributes.length) {
        const attr = attributes
            .map(([name, value]) => `${name}="${value}"`) // e.g. ["id", "box"] → id="box"
            .join(" "); // merge all into one string
        htmlAttributes.push(attr);
    }

    // Self-closing tags like <img /> or <br /> don't wrap any content,
    // so we return early with a self-closing format.
    if (!isContainer) {
        return `<${tag} ${htmlAttributes.join(" ")} />`;
    }

    // For container tags like <div> or <p>, wrap the slot content
    // between the opening and closing tag.
    return `<${tag} ${htmlAttributes.join(" ")}>${slot}</${tag}>`;
}
