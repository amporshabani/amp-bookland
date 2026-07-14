export interface Wishlist {
  _id: string;
  title: string;
  price: number;
  discountPrice?: number;
  imageUrl: string;
  slug: string;
  stock: number;
}
