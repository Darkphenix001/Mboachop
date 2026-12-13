import type { BasketError } from "../basket/basket.ts";

export type BasketChange =
  | { kind: "added" | "changed"; name: string; quantity: number; total: number }
  | { kind: "removed"; name: string; index: number; total: number }
  | { kind: "refused"; name: string; error: BasketError };

// teach TypeScript the new event name, so listeners get a typed detail
declare global {
  interface HTMLElementEventMap {
    basketchange: CustomEvent<BasketChange>;
  }
}