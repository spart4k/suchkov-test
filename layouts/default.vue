<script setup lang="ts">
import Header from "~/components/Header.vue";
import NButton from "~/components/Button.vue";
const bannerStore = useBannerStore()
</script>

<template>
  <div class="layout layout-default">
    <div
        v-if="bannerStore.isVisible"
        class="top-banner"
    >
      <div class="">
        <NButton class="top-banner-discount">
          Акция
        </NButton>
        <NuxtLink class="n-link" to="/discount">
          Квартиры месяца со скидкой -30%
        </NuxtLink>
      </div>
      <svg class="i-close top-banner-close" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" @click="bannerStore.closeBanner">
        <rect x="0.5" y="0.5" width="21" height="21" rx="3.5" stroke="#282525" stroke-opacity="0.4"/>
        <path d="M15.6924 6.40332L6.5 15.5957" stroke="#282525"/>
        <path d="M6.30761 6.40332L15.5 15.5957" stroke="#282525"/>
      </svg>
    </div>
    <Header />
    <slot />
    <div class="global-call">
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="22" fill="#FDC300"/>
        <path d="M38.4466 35.1755C38.6569 35.3865 38.8146 35.644 38.9068 35.9273C38.999 36.2106 39.0232 36.5116 38.9775 36.806C38.9318 37.1004 38.8173 37.3798 38.6435 37.6217C38.4696 37.8637 38.2413 38.0613 37.9768 38.1985C36.4658 39.0061 34.7054 39.2125 33.0486 38.7763C28.6513 37.6693 22.3307 31.3487 21.2237 26.9514C20.7875 25.2946 20.9939 23.5342 21.8015 22.0232C21.9387 21.7587 22.1363 21.5304 22.3783 21.3565C22.6202 21.1827 22.8996 21.0682 23.194 21.0225C23.4884 20.9768 23.7894 21.001 24.0727 21.0932C24.356 21.1854 24.6135 21.3431 24.8245 21.5534L26.701 23.4289C26.9716 23.6968 27.1547 24.0404 27.2262 24.4144C27.2977 24.7884 27.2542 25.1753 27.1015 25.5241C26.9344 25.9154 26.6971 26.2729 26.4013 26.5789C24.2558 28.7244 31.2765 35.7451 33.4211 33.5987C33.7271 33.3019 34.0849 33.0637 34.4768 32.8958C34.8256 32.7428 35.2125 32.6992 35.5866 32.7707C35.9606 32.8422 36.3042 33.0255 36.572 33.2963L38.4466 35.1755Z" fill="#282525"/>
      </svg>
      <div class="impulse"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .layout {
    height: 100%;
  }
  .top-banner {
    position: sticky;
    background-color: $color-white;
    height: 40px;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 10;
    color: $color-black;
    text-align: center;
    align-content: center;
    cursor: pointer;
    &-discount {
      margin-right: 20px;
    }
    &-close {
      position: absolute;
      right: 40px;
      top: 10px;
    }
  }
  @keyframes pulse {
    0% {
      transform: scale(1);
      opacity: 0.5;
    }
    50% {
      transform: scale(1.2);
      opacity: 0.8;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  .global-call {
    position: fixed;
    right: 40px;
    bottom: 40px;
    z-index: 10;
    cursor: pointer;
  }
  svg {
    position: relative;
    z-index: 10;
  }
  .impulse {
    position: absolute;
    width: 60px;
    height: 60px;
    left: 0;
    top: 0;
    z-index: 5;
    border-radius: 50%; // делает круг
    background-color: $color-primary; // #FDC300
    animation: pulse 2s ease-in-out infinite; // пульсация каждые 2 секунды
    will-change: transform, opacity; // оптимизация производительности
  }
</style>