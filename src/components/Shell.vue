<script setup lang="ts">
import { ref } from "vue";
import {
  Bell,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  FileText,
  House,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Plus,
  Settings,
  ShoppingCart,
  TriangleAlert,
  Truck,
  Users,
  X,
} from "@lucide/vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import Logo from "@/components/Logo.vue";
import Search from "@/components/Search.vue";
import ThemeButton from "@/components/ThemeButton.vue";
import Popover from "@/components/Popover.vue";
import Avatar from "@/components/Avatar.vue";
import { buttonStyles } from "@/lib/ui";
import { orders } from "@/lib/data";

const open = orders.filter((o) => o.status === "New" || o.status === "Late").length;

const menu = [
  {
    title: "Work",
    links: [
      { href: "/", label: "Overview", icon: House },
      { href: "/orders", label: "Orders", icon: ShoppingCart, count: open },
      { href: "/products", label: "Products", icon: Package },
      { href: "/customers", label: "Customers", icon: Users },
      { href: "/invoices", label: "Invoices", icon: FileText },
      { href: "/deliveries", label: "Deliveries", icon: CalendarDays },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/reports", label: "Reports", icon: ChartColumn },
      { href: "/components", label: "Components", icon: LayoutGrid },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

const notices = [
  {
    icon: TriangleAlert,
    style: "bg-bad-soft text-bad",
    text: "W-2477 is late",
    note: "Harbour Cycles, Cork",
    href: "/orders/W-2477",
  },
  {
    icon: Package,
    style: "bg-warn-soft text-warn",
    text: "Only 6 chains left",
    note: "11-speed, usually 80",
    href: "/products",
  },
  {
    icon: Truck,
    style: "bg-good-soft text-good",
    text: "Two vans leave today",
    note: "Lyon and Rome, Cork",
    href: "/deliveries",
  },
];

const iconButton = "relative grid h-10 w-10 place-items-center rounded-lg hover:bg-sunken";

const route = useRoute();
const isActive = (href: string) => (href === "/" ? route.path === "/" : route.path.startsWith(href));
const shown = ref(false);
</script>

<template>
  <div class="min-h-dvh lg:grid lg:grid-cols-[14.75rem_minmax(0,1fr)]">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
    >
      Skip to content
    </a>
    <button
      v-if="shown"
      type="button"
      aria-label="Close menu"
      @click="shown = false"
      class="fixed inset-0 z-10 bg-black/50 lg:hidden"
    />
    <div
      id="menu"
      class="no-print fixed inset-y-0 left-0 z-20 w-64 flex-col overflow-y-auto bg-side px-3.5 py-5 text-side-text lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-auto"
      :class="shown ? 'flex' : 'hidden'"
    >
      <div class="flex items-center justify-between px-2.5 text-white">
        <Logo />
        <button type="button" aria-label="Close menu" @click="shown = false" class="p-2 lg:hidden">
          <X aria-hidden="true" class="h-5 w-5" />
        </button>
      </div>
      <nav aria-label="Main" class="mt-6 grid gap-5">
        <div v-for="group in menu" :key="group.title">
          <p class="mb-1.5 px-3 text-sm">{{ group.title }}</p>
          <ul class="grid gap-0.5">
            <li v-for="{ href, label, icon: Icon, count } in group.links" :key="href">
              <RouterLink
                :to="href"
                :aria-current="isActive(href) ? 'page' : undefined"
                @click="shown = false"
                class="flex min-h-10 items-center gap-3 rounded-lg px-3 font-medium hover:bg-white/10 aria-[current=page]:bg-side-active aria-[current=page]:text-side-active-text"
              >
                <component :is="Icon" aria-hidden="true" class="h-5 w-5" :stroke-width="1.8" />
                {{ label }}
                <span
                  v-if="count"
                  class="ml-auto rounded-full bg-white/15 px-2 text-sm font-semibold in-aria-[current=page]:bg-black/10"
                >
                  {{ count }}
                  <span class="sr-only">to deal with</span>
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </nav>
      <p class="mt-auto border-t border-white/15 px-3 pt-4 text-sm">Sample data. Nothing you do here is saved.</p>
    </div>
    <div class="min-w-0">
      <header
        class="no-print sticky top-0 z-5 flex items-center gap-1.5 border-b border-line bg-surface px-4 py-3 sm:gap-2 lg:px-7"
      >
        <button
          type="button"
          aria-label="Open menu"
          :aria-expanded="shown"
          aria-controls="menu"
          @click="shown = true"
          class="lg:hidden"
          :class="iconButton"
        >
          <Menu aria-hidden="true" class="h-5 w-5" />
        </button>
        <Search />
        <span class="flex-1" />
        <ThemeButton :class="iconButton" />
        <Popover label="Notifications" :class="iconButton">
          <template #button>
            <Bell aria-hidden="true" class="h-5 w-5" />
            <span class="absolute top-2 right-2.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-chart-3" />
          </template>
          <p class="px-3 pt-2 pb-1 text-lg font-semibold">Notifications</p>
          <ul>
            <li v-for="n in notices" :key="n.text">
              <RouterLink :to="n.href" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
                <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg" :class="n.style">
                  <component :is="n.icon" aria-hidden="true" class="h-5 w-5" />
                </span>
                <span class="leading-tight">
                  {{ n.text }}
                  <span class="block text-sm text-muted">{{ n.note }}</span>
                </span>
              </RouterLink>
            </li>
          </ul>
        </Popover>
        <Popover label="Mina Aldous, account" class="flex items-center gap-1 rounded-lg p-1 hover:bg-sunken">
          <template #button>
            <Avatar name="Mina Aldous" />
            <ChevronDown aria-hidden="true" class="hidden h-4 w-4 sm:block" />
          </template>
          <p class="border-b border-line px-3 pt-2 pb-3 leading-tight font-semibold">
            Mina Aldous
            <span class="block text-sm font-normal text-muted">Warehouse lead</span>
          </p>
          <RouterLink to="/settings" class="mt-1 flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
            <Settings aria-hidden="true" class="h-5 w-5" />
            Settings
          </RouterLink>
          <RouterLink to="/login" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
            <LogOut aria-hidden="true" class="h-5 w-5" />
            Sign out
          </RouterLink>
        </Popover>
        <RouterLink to="/orders/new" class="ml-1 max-sm:w-10 max-sm:px-0" :class="buttonStyles.primary">
          <Plus aria-hidden="true" class="h-5 w-5" />
          <span class="max-sm:sr-only">New order</span>
        </RouterLink>
      </header>
      <main id="main" class="px-4 py-6 lg:px-7 lg:py-7 print:p-0">
        <div class="mx-auto max-w-7xl"><RouterView /></div>
      </main>
    </div>
  </div>
</template>
