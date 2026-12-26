<script setup lang="ts">
const config = useRuntimeConfig();
</script>

<template>
  <footer class="py-10 w-full text-center">
    Andrés Felipe Estupiñan Peláez &copy; {{ new Date().getFullYear() }}<br />
    <small>
      <a :href="config.public.repositoryUrl" target="_blank" rel="noopener noreferrer">
        {{ $t("footer-check-how") }}
      </a>
    </small>
  </footer>
</template>
