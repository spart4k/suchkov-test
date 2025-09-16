<template>
  <div class="page">
    <div class="background"></div>

    <ParallaxSlide
        v-for="(slide, index) in slides"
        :key="index"
        :image-src="slide.src"
        :delay="calculatedDelay(index)"
        :duration="animationDuration"
    />
  </div>
</template>

<script setup lang="ts">
import ParallaxSlide from '~/components/ParallaxSlide.vue'

const slides = [
  { src: '/images/image.png' },
  { src: '/images/image-1.png' },
  { src: '/images/image-2.png' },
  { src: '/images/image-3.png' },
  { src: '/images/image-4.png' },
  { src: '/images/image-5.png' },
]

const animationDuration = 2000 // 2 секунды на один слайд (можно менять)

const calculatedDelay = (index: number) => {
  const spacing = animationDuration / slides.length
  return index * spacing
}
</script>

<style scoped>
.page {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 1;
}
</style>