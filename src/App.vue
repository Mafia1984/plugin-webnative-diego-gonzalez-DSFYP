
<template>
  <div class="wrap">
    <header>
      <img alt="logo" src="/favicon.svg" width="28" height="28" />
      <h1>DSyP · WebNative Base</h1>
      <nav>
        <RouterLink to="/">Inicio</RouterLink>
        <span>·</span>
        <RouterLink to="/about">Acerca de</RouterLink>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style>
  :root{ --verde:#2e7d32; --naranja:#ff6f00; }
  body{ margin:0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; }
  .wrap{ padding:20px; }
  header{ display:flex; align-items:center; gap:12px; }
  nav a{ color: var(--naranja); text-decoration:none; font-weight:700; }
  nav a.router-link-active{ color: var(--verde); }
</style>
