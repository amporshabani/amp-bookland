//* FEATURE ENTRY POINT (PUBLIC API)
//! This file acts as an interface, exporting the allowed api, components, hooks,
//! or types of this feature for shared use across other features.

export type { Order, OrderItem as IOrderItem } from "./types";

//for page and another feature
export { CheckoutButton } from "./components/CheckoutButton";

//for another feature
export { OrderItem } from "./components/OrderItem";

export { OrdersTab } from "./components/OrdersTab";

export {PaymentFailed} from "./components/PaymentFailed";
export {PaymentSuccess} from "./components/PaymentSuccess";