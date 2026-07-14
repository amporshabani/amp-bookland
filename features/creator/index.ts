//* FEATURE ENTRY POINT (PUBLIC API)
//! This file acts as an interface, exporting the allowed api, components, hooks,
//! or types of this feature for shared use across other features.

//for another feature
export type { Creator } from "./types";
export { PublisherShelf } from "./components/PublisherShelf";

//for page
export type { UrlRole } from "./types";
export { ROLE_MAP } from "./types";
export { CreatorArchive } from "./components/CreatorArchive";

export { getCreatorsApi } from "./api/api";

export { getCreatorBySlugApi } from "./api/api";
