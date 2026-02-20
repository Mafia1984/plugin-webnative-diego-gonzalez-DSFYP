
<template>
  <section class="card">
    <h2>Hola, soy Diego Gonzalez</h2>
    <p>Programa: <b>Desarrollo de Software y Programación</b>.</p>
    <button @click="sumar">count is {{ store.count }}</button>
    <button @click="store.reset()">Reset</button>
  </section>
</template>

<script setup lang="ts">
import { useUserStore } from '../stores/user'
const store = useUserStore()
const sumar = () => store.sumar()
</script>

<style scoped>
.card{ padding:16px; border:1px solid #eee; border-radius:12px; max-width:420px; }
button{ background:#2e7d32; color:#fff; border:0; padding:10px 14px; border-radius:10px; cursor:pointer; margin-right:8px; }
</style>
