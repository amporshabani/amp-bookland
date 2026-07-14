//* FEATURE ENTRY POINT (PUBLIC API)
//! This file acts as an interface, exporting the allowed api, components, hooks,
//! or types of this feature for shared use across other features.

// Api
export { getCategoriesApi, getCategoryBySlugApi } from "./api/api";

// Hooks
export { useMegaMenu } from "./hooks/useMegaMenu";

// Types
export type { Category, CategoryTree } from "./types";

// Components

export { CategoryArchive } from "./components/CategoryArchive";
export { CategoryShelf } from "./components/CategoryShelf";
export { CategoryOverlay } from "./components/CategoryOverlay";
export { CategoryHeader } from "./components/CategoryHeader";
