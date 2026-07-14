//* FEATURE ENTRY POINT (PUBLIC API)
//! This file acts as an interface, exporting the allowed components, hooks,
//! or types of this feature for shared use across other features.

// for page
export { CommentContainer } from "./components/CommentContainer";

//for another features
export { UserCommentItem } from "./components/UserCommentItem";
export { useMyComments } from "./hooks";
export { CommentTab } from "./components/CommentTab";
