<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { useNodeAmbassadorApi } from '~/utils/api';

const route = useRoute();
const api = useNodeAmbassadorApi();
const { stripe } = useClientStripe();

const formData = reactive({
  first_name: '',
  last_name: '',
  email: '',
  address: '',
  country: '',
  city: '',
  zip: ''
});

const { data } = await useAsyncData(`code:${route.params.code}`, () =>
  api(`links/${route.params.code}`)
);

// quantities is reactive: productId -> quantity
const quantities = ref<Record<number, number>>({});

// Derive products from the async data safely
const products = computed(() => data.value?.products ?? []);
const user = computed(() => data.value?.user ?? {});

// Initialize quantities whenever products change
watchEffect(() => {
  products.value.forEach((product: any) => {
    if (quantities.value[product.id] == null) {
      quantities.value[product.id] = 0;
    }
  });
});

// Reactive total based on products & quantities
const total = computed(() =>
  products.value.reduce((sum: number, product: any) => {
    const qty = quantities.value[product.id] ?? 0;
    return sum + product.price * qty;
  }, 0)
);

async function submit() {
  const data = await api('orders', {method: 'post', body: {
    ...formData,
      code: route.params.code,
      products: products.value.map((p) => ({
        product_id: p.id,
        quantity: quantities.value[p.id],
      })),
    }});

  stripe.value.redirectToCheckout({sessionId: data.id});
}

</script>

<template>
  <div class="container" v-if="data">
    <main>
      <div class="py-5 text-center">
        <h1 class="h2">Welcome</h1>
        <p class="lead">
          {{ user.first_name }} {{ user.last_name }} has invited you
          to buy these products!
        </p>
      </div>
      <div class="row g-5">
        <div class="col-md-5 col-lg-4 order-md-last">
          <h4 class="d-flex justify-content-between align-items-center mb-3">
            <span class="text-primary">Products</span>
          </h4>
          <ul class="list-group mb-3">
            <template v-for="product in products" :key="product.id">
              <li class="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 class="my-0">{{ product.title }}</h6>
                  <small class="text-body-secondary">
                    {{ product.description }}
                  </small>
                </div>
                <span class="text-body-secondary">${{ product.price }}</span>
              </li>
              <li class="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 class="my-0">Quantity</h6>
                </div>
                <input
                  v-model.number="quantities[product.id]"
                  class="text-muted form-control quantity"
                  type="number"
                  min="0"
                />
              </li>
            </template>

            <li class="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>${{ total }}</strong>
            </li>
          </ul>
        </div>
        <div class="col-md-7 col-lg-8">
          <h4 class="mb-3">Personal Info</h4>
          <form class="needs-validation" novalidate @submit.prevent="submit">
            <div class="row g-3">
              <div class="col-sm-6">
                <label for="firstName" class="form-label">First name</label>
                <input
                    v-model="formData.first_name"
                    type="text"
                    class="form-control"
                    id="firstName"
                    placeholder="First Name"
                    required
                />
              </div>
              <div class="col-sm-6">
                <label for="lastName" class="form-label">Last name</label>
                <input
                    v-model="formData.last_name"
                    type="text"
                    class="form-control"
                    id="lastName"
                    placeholder="Last Name"
                    required
                />
              </div>
              <div class="col-12">
                <label for="email" class="form-label"
                >Email</label
                >
                <input
                    v-model="formData.email"
                    type="email"
                    class="form-control"
                    id="email"
                    placeholder="you@example.com"
                />
              </div>
              <div class="col-12">
                <label for="address" class="form-label">Address</label>
                <input
                    v-model="formData.address"
                    type="text"
                    class="form-control"
                    id="address"
                    placeholder="1234 Main St"
                    required
                />
              </div>
              <div class="col-md-5">
                <label for="country" class="form-label">Country</label>
                <input
                    v-model="formData.country"
                    type="text"
                    class="form-control"
                    id="country"
                    placeholder="Country"
                />
              </div>
              <div class="col-md-4">
                <label for="city" class="form-label">City</label>
                <input
                    v-model="formData.city"
                    type="text"
                    class="form-control"
                    id="city"
                    placeholder="City"
                />
              </div>
              <div class="col-md-3">
                <label for="zip" class="form-label">Zip</label>
                <input
                    v-model="formData.zip"
                    type="text"
                    class="form-control"
                    id="zip"
                    placeholder="Zip"
                />
              </div>
            </div>

            <hr class="my-4" />

            <button class="w-100 btn btn-primary btn-lg" type="submit">
              Checkout
            </button>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.quantity {
  width: 65px
}
</style>
