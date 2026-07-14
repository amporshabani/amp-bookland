//* FEATURE ENTRY POINT (PUBLIC API)
//! This file acts as an interface, exporting the allowed components, hooks,
//! or types of this feature for shared use across other features.

//for page and another feautre
export { WishlistButton } from "./components/WishlistButton";

//for another feature
export { WishlistItem } from "./components/WishlistItem";
export type { Wishlist } from "./types";

export { WishlistTab } from "./components/WishlistTab";
