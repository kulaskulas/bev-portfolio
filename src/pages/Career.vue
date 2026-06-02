<template>
  <section
    id="career"
    class="max-w-5xl mx-auto px-4 md:px-6 py-16"
  >

    <!-- Title -->
    <h2 class="text-2xl md:text-3xl font-semibold text-center mb-12 text-gray-800">
      Career Timeline
    </h2>

    <div class="relative border-l-2 border-gray-200 pl-6 md:pl-10 space-y-10">

      <div
        v-for="(item, index) in timeline"
        :key="item.title"
        :ref="el => setRefs(el, index)"
        class="relative opacity-0 translate-y-6 transition-all duration-700 ease-out"
      >

        <!-- DOT -->
        <span class="absolute -left-[10px] top-1 w-4 h-4 bg-[#FCD268] rounded-full border-4 border-white shadow"></span>

        <!-- CARD -->
        <div class="bg-white p-5 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition">
          <h3 class="text-lg font-semibold text-gray-900">
            {{ item.title }}
          </h3>

          <p class="text-sm text-gray-500">
            {{ item.year }}
          </p>

          <ul
            v-if="Array.isArray(item.description)"
            class="mt-2 text-gray-600 text-sm leading-relaxed space-y-2"
          >
            <li
              v-for="desc in item.description"
              :key="desc"
              class="flex gap-2"
            >
              <span class="text-[#fcd268] mt-1 text-lg leading-none">•</span>
              <span>{{ desc }}</span>
            </li>
          </ul>

          <!-- If not array → show paragraph -->
          <p v-else class="mt-2 text-gray-600 text-sm leading-relaxed">
            {{ item.description }}
          </p>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'

const timeline = [
  {
    title: 'Certified Public Accountant (CPA)',
    year: '2019',
    description:
      'Achieved Certified Public Accountant (CPA) licensure after successfully passing the CPA board examination.'
  },
  {
    title: 'Accounting Specialist @ P&A Grant Thornton',
    year: '2019 - 2020',
     description: [
      'Account Reconciliations (AP, AR, Cash): Match and verify accounting records with statements to ensure accuracy and resolve differences.',
      'Aging of Receivables: Track unpaid customer invoices based on how long they have been outstanding.',
      'Prepaid Expenses: Record and monitor expenses paid in advance and allocate them over time as they are used.',
      'Recording Acquisition of Assets: Document and update the purchase of company assets in the accounting records.'
    ]
  },
  {
    title: 'Financial Advisor @ Pru Life UK',
    year: '2022 (part-time)',
     description: [
        'Licensed Financial Advisor.',
        'Client consultation and financial assessment.',
        'Financial Advice.',
        'Create and customized plans.'
      ]
    },
  {
    title: 'Asst. Accounting Manager @ GAC Group',
    year: '2020 - Present',
    description:
      'Focused on auditing, compliance, and financial advisory services for clients.'
  },
]

// refs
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

          entry.target.style.transitionDelay = `${index * 120}ms`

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