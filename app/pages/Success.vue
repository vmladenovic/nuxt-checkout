<script setup lang="ts">
import {useNodeAmbassadorApi} from "~/utils/api";

onMounted(async () => {
  const api = useNodeAmbassadorApi();
  const data = await api('orders/confirm', {method: 'POST', body: {
    session: useRoute().query.session_id
    }});

  console.log({data});
});
</script>

<template>
  <div class="container">
    <main>
      <div class="py-5 text-center">
        <h2>Success</h2>
        <p class="lead">Your purchase has been completed!</p>
      </div>
    </main>
  </div>
</template>

<style scoped>

</style>