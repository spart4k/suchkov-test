<template>
  <div class="parallax-slide" :style="{ left: slidePosition + 'vw' }">
    <div
        class="parallax-image"
        :style="{
        backgroundImage: `url(${imageSrc})`,
        transform: `translateX(${imageOffset}px)`,
      }"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue'
import { gsap } from 'gsap'

const props = defineProps<{
  imageSrc: string
  delay?: number
  duration?: number
}>()

const state = reactive({
  slidePosition: -20,
})

const slidePosition = computed(() => state.slidePosition)

const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1920)
const parallaxFactor = 1

const imageOffset = computed(() => {
  return -(slidePosition.value * (windowWidth.value / 100)) * parallaxFactor
})

let animation: gsap.core.Tween | null = null

onMounted(() => {
  const duration = (props.duration || 2500) / 1000
  const delay = (props.delay || 0) / 1000

  animation = gsap.to(state, {
    slidePosition: 100,
    slideWidth: 20,
    duration,
    ease: 'none',
    delay,
  })

  const tickerCleanup = gsap.ticker.add(() => {})

  onUnmounted(() => {
    if (animation) animation.kill()
    gsap.ticker.remove(tickerCleanup)
  })
})
</script>

<style scoped>
.parallax-slide {
  position: absolute;
  top: 0;
  width: 20vw;
  height: 100vh;
  overflow: hidden;
  z-index: 10;
  pointer-events: none;
}

.parallax-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw; /* важно: растягиваем на всю ширину экрана */
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  will-change: transform;
  transform-origin: left center;
}
</style>