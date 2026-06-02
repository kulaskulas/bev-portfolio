<script setup>
import HelloWorld from './components/HelloWorld.vue';
import Header from './components/layouts/Header.vue';
import Footer from './components/layouts/Footer.vue';
import Main from './components/layouts/Main.vue';

</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <Header />
    <!-- Main Content -->
    <Main />
    <!--Footer  -->
    <Footer />
    <!-- <HelloWorld /> -->
  </div>
 
</template>
