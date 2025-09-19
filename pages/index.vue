<script setup lang="ts">
import Parallax from '~/components/Parallax.vue'
await useAsyncData('users', async () => {
  // Закоменченый запрос к API
});
</script>

<template>
  <div class="page">
    <Parallax />
  </div>
</template>

<style scoped lang="scss">
.page {
  width: 100vw;
  height: 100%;
  position: relative;
  overflow: hidden;
  background-image: url('/images/background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 1;
}
</style>