<template>
  <header class="bg-white/90 backdrop-blur shadow-sm h-16 sticky top-0 z-50 transition-colors duration-300 md:block hidden">
    <div class="max-w-7xl xl:px-0 lg:px-6 px-6 mx-auto h-full md:px-10 flex items-center justify-between">
      <div class="text-2xl font-bold">
        <img :src="bevLogo" alt="Logo" class="w-12 h-12 object-contain">
      </div>
      <nav>
        <ul class="flex items-center gap-8 text-sm font-medium tracking-wide text-gray-700">
          <li>
             <a
                href="#home"
                @click.prevent="scrollTo('home')"
                class="relative transition-colors duration-200"
                :class="activeSection === 'home' ? 'text-[#FCD268]' : 'text-gray-700'"
              >
              Home
              <span
                v-if="activeSection === 'home'"
                class="absolute left-0 -bottom-1 w-full h-[2px] bg-[#FCD268]"
              ></span>
            </a>
          </li>

          <li>
            <a
              href="#career"
              @click.prevent="scrollTo('career')"
              class="relative transition-colors duration-200"
              :class="activeSection === 'career' ? 'text-[#FCD268]' : 'text-gray-700'"
            >
              Career
              <span
                v-if="activeSection === 'career'"
                class="absolute left-0 -bottom-1 w-full h-[2px] bg-[#FCD268]"
              ></span>
            </a>
          </li>

          <li>
            <a href="#about"
              class="relative transition-colors duration-200 hover:text-[#FCD268] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#FCD268] hover:after:w-full after:transition-all after:duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#projects"
              class="relative transition-colors duration-200 hover:text-[#FCD268] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#FCD268] hover:after:w-full after:transition-all after:duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact"
              class="relative transition-colors duration-200 hover:text-[#FCD268] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#FCD268] hover:after:w-full after:transition-all after:duration-300">
              Contact
            </a>
          </li>

        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import bevLogo from '../../assets/images/bev-logo.png'
import { ref, onMounted, onUnmounted } from 'vue'
import { scrollTo } from '../../helper/utils'

const activeSection = ref('home')

const sections = ['home', 'career', 'about', 'projects', 'contact']

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    {
      root: null,
      threshold: 0.55, // 👈 key fix (section must be 55% visible)
    }
  )

  sections.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>