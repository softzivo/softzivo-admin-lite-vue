<script setup lang="ts">
import { ref } from "vue";
import { CircleCheck, Info, Trash2, TriangleAlert, Upload } from "@lucide/vue";
import Panel from "@/components/Panel.vue";
import Button from "@/components/Button.vue";
import Badge from "@/components/Badge.vue";
import Avatar from "@/components/Avatar.vue";
import Field from "@/components/Field.vue";
import SelectField from "@/components/SelectField.vue";
import Dialog from "@/components/Dialog.vue";
import Toast from "@/components/Toast.vue";
import Segments from "@/components/Segments.vue";
import Meter from "@/components/Meter.vue";
import Tabs from "@/components/Tabs.vue";
import { type Tone } from "@/lib/ui";

const notes = [
  { icon: Info, tone: "bg-brand-soft text-brand-strong", text: "The price list changes on Monday." },
  { icon: CircleCheck, tone: "bg-good-soft text-good", text: "The order was sent to the warehouse." },
  {
    icon: TriangleAlert,
    tone: "bg-bad-soft text-bad",
    text: "The label printer has no paper. Add paper and try again.",
  },
];

const size = ref("m");
const asking = ref(false);
const toast = ref("");
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2 xl:gap-5">
    <Panel title="Buttons">
      <div class="flex flex-wrap gap-3">
        <Button>Save changes</Button>
        <Button variant="quiet">
          <Upload aria-hidden="true" class="h-5 w-5" />
          Upload list
        </Button>
        <Button variant="danger">
          <Trash2 aria-hidden="true" class="h-5 w-5" />
          Delete order
        </Button>
        <Button disabled>Not ready</Button>
      </div>
    </Panel>
    <Panel title="Labels and people">
      <div class="flex flex-wrap items-center gap-3">
        <Badge v-for="(t, i) in ['brand', 'good', 'warn', 'bad', 'quiet'] as Tone[]" :key="t" :tone="t">
          {{ ["New", "Paid", "Low", "Late", "Draft"][i] }}
        </Badge>
        <span class="flex -space-x-2 *:border-2 *:border-surface">
          <Avatar v-for="n in ['Mina Aldous', 'Jana Petersen', 'Bram Visser']" :key="n" :name="n" />
        </span>
      </div>
    </Panel>
    <Panel title="Form fields">
      <div class="grid gap-5 sm:grid-cols-2">
        <Field id="demo-name" label="Part name" model-value="Chain, 11-speed" />
        <SelectField id="demo-shelf" label="Shelf" model-value="A, drivetrain">
          <option>A, drivetrain</option>
          <option>B, brakes</option>
        </SelectField>
        <Field id="demo-price" label="Price" hint="Without tax" inputmode="decimal" />
        <Field id="demo-amount" label="Amount" model-value="0" error="Enter a whole number, 1 or more." />
      </div>
    </Panel>
    <Panel title="Messages">
      <ul class="grid gap-3">
        <li
          v-for="{ icon: Icon, tone, text } in notes"
          :key="text"
          class="flex gap-3 rounded-lg px-4 py-3 font-medium"
          :class="tone"
        >
          <component :is="Icon" aria-hidden="true" class="mt-px h-5 w-5 shrink-0" />
          {{ text }}
        </li>
      </ul>
    </Panel>
    <Panel title="Dialog and notice">
      <p class="mb-4 text-muted">A dialog asks before something is lost. A notice says that something worked.</p>
      <div class="flex flex-wrap gap-3">
        <Button variant="quiet" @click="asking = true">Open dialog</Button>
        <Button variant="quiet" @click="toast = 'Price list saved'">Show notice</Button>
      </div>
      <Dialog v-model="asking" title="Delete order W-2481?">
        <template #actions>
          <Button variant="quiet" @click="asking = false">Keep it</Button>
          <Button
            variant="danger"
            @click="
              asking = false;
              toast = 'Order deleted';
            "
          >
            Delete order
          </Button>
        </template>
        The customer is not told. You can’t bring the order back.
      </Dialog>
      <Toast v-model="toast" />
    </Panel>
    <Panel title="Choices and progress">
      <Segments
        label="Size"
        :options="[
          { value: 's', label: 'Small' },
          { value: 'm', label: 'Medium' },
          { value: 'l', label: 'Large' },
        ]"
        v-model="size"
      />
      <div class="mt-6 grid gap-4">
        <Meter :value="72" :max="100" />
        <Meter :value="38" :max="100" tone="warn" />
        <Meter :value="9" :max="100" tone="bad" />
      </div>
    </Panel>
    <Panel title="Tabs" class="lg:col-span-2">
      <Tabs
        label="Part details"
        :tabs="[
          { title: 'Details', content: 'Fits 11-speed cassettes. 116 links, with a quick link in the box.' },
          { title: 'Suppliers', content: 'Two suppliers. The faster one delivers in three days.' },
          { title: 'History', content: 'The price last changed in January, from $22.90 to $24.50.' },
        ]"
      />
    </Panel>
  </div>
</template>
