<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { FileText, Package, Search as SearchIcon, ShoppingCart, Users } from "@lucide/vue";
import { useRouter } from "vue-router";
import { orders, products, customers } from "@/lib/data";

const pages = ["Products", "Customers", "Invoices", "Deliveries", "Reports", "Components", "Settings"];

const everything = [
  ...orders.map((o) => ({ icon: ShoppingCart, text: `${o.id} ${o.customer}`, kind: "Order", href: `/orders/${o.id}` })),
  ...products.map((p) => ({
    icon: Package,
    text: `${p.name} ${p.sku}`,
    kind: "Part",
    href: `/products?find=${p.sku}`,
  })),
  ...customers.map((c) => ({ icon: Users, text: `${c.name}, ${c.city}`, kind: "Customer", href: "/customers" })),
  ...pages.map((p) => ({ icon: FileText, text: p, kind: "Page", href: `/${p.toLowerCase()}` })),
];

/** Finds orders, parts, customers and pages. Opens with Ctrl K or Command K. */

const router = useRouter();
const dialog = useTemplateRef<HTMLDialogElement>("dialog");
const query = ref("");
const chosen = ref(0);
const needle = computed(() => query.value.trim().toLowerCase());
const found = computed(() => everything.filter((e) => e.text.toLowerCase().includes(needle.value)).slice(0, 7));

function show() {
  query.value = "";
  chosen.value = 0;
  dialog.value?.showModal();
}
function onShortcut(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!dialog.value?.open) show();
  }
}
onMounted(() => document.addEventListener("keydown", onShortcut));
onUnmounted(() => document.removeEventListener("keydown", onShortcut));

function go(href: string) {
  dialog.value?.close();
  router.push(href);
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const step = e.key === "ArrowDown" ? 1 : -1;
    if (found.value.length) chosen.value = (chosen.value + step + found.value.length) % found.value.length;
  }
  if (e.key === "Enter" && found.value[chosen.value]) go(found.value[chosen.value].href);
}
</script>

<template>
  <button
    type="button"
    @click="show"
    class="flex h-10 min-w-0 items-center gap-2.5 rounded-lg bg-canvas px-3 text-muted hover:text-ink sm:w-96"
  >
    <SearchIcon aria-hidden="true" class="h-5 w-5 shrink-0" />
    <span class="truncate max-sm:sr-only">Search orders, parts, customers</span>
    <kbd class="ml-auto hidden rounded border border-line bg-surface px-1.5 font-sans text-xs font-semibold md:block">
      Ctrl K
    </kbd>
  </button>
  <dialog
    ref="dialog"
    aria-label="Search"
    @click.self="dialog?.close()"
    class="mx-auto mt-[12vh] w-[min(36rem,92vw)] rounded-2xl bg-surface text-ink backdrop:bg-black/50"
  >
    <input
      type="text"
      role="combobox"
      aria-label="Order, part, customer or page"
      aria-expanded="true"
      aria-controls="found"
      :aria-activedescendant="found.length ? `found-${chosen}` : undefined"
      placeholder="Order, part, customer or page"
      v-model="query"
      @input="chosen = 0"
      @keydown="onKeydown"
      class="w-full border-b border-line bg-transparent px-5 py-4 text-lg outline-none placeholder:text-muted"
    />
    <ul id="found" role="listbox" aria-label="Results" class="p-2">
      <li
        v-for="(f, i) in found"
        :key="f.href + f.text"
        :id="`found-${i}`"
        role="option"
        :aria-selected="i === chosen"
        @click="go(f.href)"
        @pointermove="chosen = i"
        class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-canvas"
      >
        <component :is="f.icon" aria-hidden="true" class="h-5 w-5 text-muted" />
        {{ f.text }}
        <span class="ml-auto text-sm text-muted">{{ f.kind }}</span>
      </li>
    </ul>
    <p v-if="found.length === 0" class="px-5 pt-1 pb-5 text-muted">Nothing found. Try an order number or a city.</p>
  </dialog>
</template>
