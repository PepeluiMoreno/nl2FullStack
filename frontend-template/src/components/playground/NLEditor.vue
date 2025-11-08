<template>
  <div class="max-w-4xl mx-auto">
    <h2 class="text-lg font-semibold mb-2">Natural Language Domain</h2>
    <textarea v-model="text" class="w-full h-72 border rounded p-3 font-mono"></textarea>
    <div class="mt-3 flex gap-2">
      <button @click="save" class="px-4 py-2 border rounded">Save</button>
      <button @click="generate" class="px-4 py-2 border rounded">Generate (dry-run)</button>
    </div>
    <p class="text-sm mt-2 opacity-70">File: playground/domain/nl_seed.txt</p>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
const text = ref('')
onMounted(async () => {
  const resp = await fetch('/playground/domain/nl_seed.txt')
  text.value = await resp.text()
})
function save() { alert('Edit the file on disk: playground/domain/nl_seed.txt') }
function generate() { alert('n8n workflow would be triggered here in a full setup.') }
</script>
