<template>
  <button class="n-button">
    <slot />
  </button>
</template>

<style scoped lang="scss">
  .n-button {
    padding: 5px 8px;
    background-color: $color-primary;
    border-radius: 4px;
  }
</style>