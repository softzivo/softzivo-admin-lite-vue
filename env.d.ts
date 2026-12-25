/// <reference types="vite/client" />
import "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
    /** The list that must hold the id in the address. */
    records?: { id: string }[];
  }
}
