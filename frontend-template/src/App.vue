<template>
  <div class="min-h-screen font-sans">
    <header class="p-4 border-b flex gap-4 items-center">
      <h1 class="text-xl font-bold">NL2FullStack Playground</h1>
      <nav class="flex gap-3">
        <router-link to="/playground/nl">NL Editor</router-link>
        <router-link to="/playground/ui">UI Preview</router-link>
        <router-link to="/playground/graphql">GraphQL</router-link>
      </nav>
      <div class="ml-auto text-sm opacity-70">GraphQL: {{ endpoint }}</div>
    </header>
    <main class="p-4">
      <router-view />
    </main>
  </div>
</template>
<script setup lang="ts">
const endpoint = (window as any).__APP_ENV__?.GRAPHQL_URL || import.meta.env.VITE_GRAPHQL_URL
</script>
