interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  brand: string;
  model: string;
  price: number;
  discount: number;
  rating: number;
  tags: string[];
  images: string[];
  thumbnail: string;
  withGifts: boolean;
  isNew: boolean;
}

const product: Product = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  description:
    "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
  category: "beauty",
  brand: "Essence",
  model: "",
  price: 9.99,
  discount: 10.48,
  rating: 2.56,
  tags: ["beauty", "mascara"],
  images: ["https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"],
  thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
  withGifts: false,
  isNew: true,
};
