<template>
  <section id="skills" class="max-w-7xl mx-auto py-16">
    <!-- px-6 md:px-10 -->

    <!-- TITLE -->
    <div class="text-center mb-12">
      <h2 class="text-2xl md:text-3xl font-semibold text-gray-800">
        Skills & Expertise
      </h2>
      <p class="text-gray-500 mt-2 text-sm md:text-base">
        Accounting, finance, compliance, and reporting expertise
      </p>
    </div>

    <!-- GRID -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      <div
        v-for="(skill, index) in skills"
        :key="skill.name"
        :ref="el => setRefs(el, index)"
        class="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-4 shadow-sm
               opacity-0 translate-y-6 transition-all duration-700 ease-out
               hover:shadow-md hover:-translate-y-1"
      >
        <component :is="skill.icon" class="w-5 h-5 text-[#1f2a44]" />
        <span class="text-sm text-gray-700 font-medium">
          {{ skill.name }}
        </span>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'

import {
  Calculator,
  FileSpreadsheet,
  BookOpen,
  Receipt,
  Banknote,
  FileText,
  ClipboardList,
  TrendingUp,
  Briefcase,
  Landmark,
  Scale,
  FileBarChart,
  CreditCard,
  Globe,
  Shield,
  Search
} from 'lucide-vue-next'

const skills = [
  { name: 'QuickBooks', icon: Calculator },
  { name: 'Microsoft Excel', icon: FileSpreadsheet },
  { name: 'Accounting', icon: BookOpen },
  { name: 'IFRS', icon: Globe },
  { name: 'Sales Tax', icon: Receipt },
  { name: 'Accounts Payable', icon: CreditCard },
  { name: 'Accounts Receivable', icon: Banknote },
  { name: 'Account Reconciliation', icon: ClipboardList },
  { name: 'Financial Accounting', icon: FileText },
  { name: 'Financial Statements', icon: FileBarChart },
  { name: 'VBA Excel', icon: FileSpreadsheet },
  { name: 'Taxation', icon: Landmark },
  { name: 'GAAP', icon: Scale },
  { name: 'Financial Reporting', icon: TrendingUp },
  { name: 'Bank Reconciliation', icon: CreditCard },
  { name: 'IAS', icon: Globe },
  { name: 'Business Law', icon: Briefcase },
  { name: 'Internal Controls', icon: Shield },
  { name: 'Auditing', icon: Search },
  { name: 'Financial Analysis', icon: TrendingUp }
]

// IMPORTANT: must be reactive array (not const [])
const cardRefs = []

const setRefs = (el, index) => {
  if (el) cardRefs[index] = el
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {

          const index = cardRefs.indexOf(entry.target)

          entry.target.style.transitionDelay = `${index * 60}ms`

          entry.target.classList.remove('opacity-0', 'translate-y-6')

          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.2
    }
  )

  cardRefs.forEach((el) => {
    if (el) observer.observe(el)
  })
})
</script>