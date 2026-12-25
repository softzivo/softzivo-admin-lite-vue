<script setup lang="ts">
import { reactive, ref } from "vue";
import SelectField from "@/components/SelectField.vue";
import Field from "@/components/Field.vue";
import Button from "@/components/Button.vue";
import { customers } from "@/lib/data";

type Form = Record<"customer" | "part" | "quantity" | "ship", string>;
type Errors = Partial<Form>;

function validate(form: Form): Errors {
  const errors: Errors = {};
  const quantity = Number(form.quantity);
  if (!form.customer) errors.customer = "Choose who the order is for.";
  if (!form.part.trim()) errors.part = "Enter a part name or number.";
  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Enter a whole number, 1 or more.";
  if (!form.ship) errors.ship = "Choose a ship date.";
  return errors;
}

const empty = { customer: "", part: "", quantity: "", ship: "" };
const form = reactive({ ...empty });
const errors = ref<Errors>({});
const created = ref("");

function submit() {
  errors.value = validate(form);
  created.value = "";

  const first = Object.keys(errors.value)[0];
  if (first) {
    document.getElementById(first)?.focus();
    return;
  }
  // Send `form` to your API here, then show its answer.
  created.value = form.customer;
  Object.assign(form, empty);
}
</script>

<template>
  <form novalidate @submit.prevent="submit" class="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
    <div role="status">
      <p v-if="created" class="mb-6 rounded-md bg-good-soft px-4 py-3 font-semibold text-good">
        Order created for {{ created }}.
      </p>
    </div>
    <div class="grid gap-5 sm:grid-cols-2">
      <div class="sm:col-span-2">
        <SelectField id="customer" v-model="form.customer" name="customer" label="Customer" :error="errors.customer">
          <option value="">Choose a customer</option>
          <option v-for="c in customers" :key="c.name" :value="c.name">{{ c.name }}, {{ c.city }}</option>
        </SelectField>
      </div>
      <div class="sm:col-span-2">
        <Field id="part" v-model="form.part" name="part" label="Part" hint="Name or part number" :error="errors.part" />
      </div>
      <Field
        id="quantity"
        v-model="form.quantity"
        name="quantity"
        label="Quantity"
        inputmode="numeric"
        :error="errors.quantity"
      />
      <Field id="ship" v-model="form.ship" name="ship" label="Ship by" type="date" :error="errors.ship" />
    </div>
    <Button type="submit" class="mt-7">Create order</Button>
  </form>
</template>
