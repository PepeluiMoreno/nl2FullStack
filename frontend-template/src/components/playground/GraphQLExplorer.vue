<template>
  <div class="max-w-4xl mx-auto">
    <h2 class="text-lg font-semibold mb-3">GraphQL Explorer (simple)</h2>
    <textarea v-model="query" class="w-full h-56 border rounded p-2 font-mono"></textarea>
    <div class="mt-2">
      <button @click="run" class="px-4 py-2 border rounded">Run</button>
    </div>
    <pre class="mt-4 bg-gray-50 p-3 overflow-auto">{{ result }}</pre>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const endpoint = (window as any).__APP_ENV__?.GRAPHQL_URL || import.meta.env.VITE_GRAPHQL_URL
const query = ref(`{ users { id email name roles { id name } } }`)
const result = ref('')
async function run() {
  const resp = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: query.value }) })
  result.value = JSON.stringify(await resp.json(), null, 2)
}
</script>
