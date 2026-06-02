<template>
  <footer class="brand-bg-yellow text-gray-600 mt-20">
    <div class="max-w-7xl xl:px-0 lg:px-6 px-6 mx-auto py-12">

      <!-- TOP GRID -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">

        <!-- Brand -->
        <div>
          <h2 class="text-2xl font-bold text-customYellow">
            Bev
          </h2>
          <p class="mt-4 text-gray-600 text-sm leading-relaxed">
            Certified Public Accountant focused on financial accuracy, compliance, and helping businesses make better financial decisions.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-gray-600">
            <li><a href="#" class="hover:text-customYellow transition">Home</a></li>
            <li><a href="#" class="hover:text-customYellow transition">About</a></li>
            <li><a href="#" class="hover:text-customYellow transition">Services</a></li>
            <li><a href="#" class="hover:text-customYellow transition">Projects</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Contact</h3>
          <ul class="space-y-2 text-gray-600 text-sm">
            <li>Email: beverly.amparo@gac.com</li>
            <li>Phone: +63 900 000 0000</li>
            <li>Location: Philippines</li>
          </ul>
        </div>

      </div>

      <!-- DIVIDER -->
      <div class="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

        <p class="text-sm text-gray-600">
          © 2026 Bev. All rights reserved.
        </p>

        <!-- Socials -->
        <div class="flex gap-5">

          <!-- LinkedIn -->
          <a
            href="#"
            target="_blank"
            class="text-gray-600  hover:text-[#0A66C2] transition"
          >
            <Linkedin class="w-5 h-5" />
          </a>

          <!-- GitHub -->
          <!-- <a
            href="#"
            target="_blank"
            class="text-gray-600 hover:text-[#FCD268] transition"
          >
            <Github class="w-5 h-5" />
          </a> -->

          <!-- Facebook -->
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=beverly.amparo@gac.com"
            target="_blank"
            class="text-gray-600 hover:text-[#EA4335] transition"
          >
            <Mail class="w-5 h-5" />
          </a>

        </div>

      </div>

    </div>
  </footer>
</template>

<script setup>
import { Linkedin, Github, Mail } from 'lucide-vue-next'
</script>