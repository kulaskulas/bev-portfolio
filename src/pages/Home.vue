<template>
  <section
    id="home"
    class="flex items-center min-h-[60vh] md:min-h-[80vh] xl:min-h-screen"
  >

    <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

      <!-- LEFT -->
      <div
        class="transition-all duration-700 ease-out"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <p class="text-sm text-gray-500 mb-4">
          👋 Hi, I'm a CPA
        </p>

        <h1 class="text-3xl md:text-5xl font-semibold tracking-tight text-deepNavy">
          Certified Public Accountant focused on financial accuracy and compliance
        </h1>

        <p class="mt-4 md:mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
          Detail-oriented and results-driven Licensed Accounting professional with proven expertise in managing tax compliance, accounts payable processes, and financial reporting in accordance with International Financial Reporting Standards (IFRS).
        </p>

        <div class="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a
            href="#"
            class="px-6 py-3 bg-[#FCD268] text-black rounded-lg text-center w-full font-medium transition hover:brightness-95"
          >
            View Projects
          </a>

          <a
            href="#"
            class="px-6 py-3 border border-[#1f2a44] text-[#1f2a44] rounded-lg text-center w-full transition-all duration-200 hover:bg-[#FCD268] hover:text-black hover:border-[#FCD268]"
          >
            Contact Me
          </a>
        </div>
      </div>

      <!-- RIGHT -->
      <div
        class="hidden lg:flex justify-center lg:justify-end transition-all duration-700 ease-out delay-150 hover:scale-105"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <img
          :src="homeImg"
          alt="Hero Image"
          class="w-full max-w-sm md:max-w-md rounded-2xl object-cover
                 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_2px_10px_rgba(0,0,0,0.04)]"
        />
      </div>

    </div>

  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import homeImg from '../assets/images/home-img.jpg'

const loaded = ref(false)

onMounted(() => {
  // trigger animation after mount
  setTimeout(() => {
    loaded.value = true
  }, 100)
})
</script>