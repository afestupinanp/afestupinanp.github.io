<script setup lang="ts">
const { t, locales, getLocaleMessage } = useI18n();
const config = useRuntimeConfig();

const { typedName, typedJob, isTypingDone, isJobTypingDone } = useTypingAnimation(
  () => t("home.welcoming"),
  () => t("home.my-name"),
);

// Reserve the width of the longest translation so switching locales
// doesn't resize the container and shift the centered layout.
const allNames = computed(() =>
  locales.value.map((locale) => (getLocaleMessage(locale.code) as any)?.home?.welcoming ?? ""),
);
const allJobs = computed(() =>
  locales.value.map((locale) => (getLocaleMessage(locale.code) as any)?.home?.["my-name"] ?? ""),
);
</script>

<template>
  <header
    class="mx-auto flex w-full max-w-full flex-col items-center gap-[50px] justify-center overflow-hidden py-[50px]"
  >
    <div class="w-full lg:w-fit text-center">
      <img
        src="/assets/me.jpeg"
        class="rounded-full w-[200px] !h-[200px] object-cover inline-block slide-up-animation border-4 border-primary"
        alt="Profile picture of Andrés Felipe Estupiñan"
      />
    </div>
    <div class="w-full min-w-0 max-w-full md:w-fit text-center overflow-hidden">
      <p class="text-lg text-center lg:text-4xl slide-up-animation min-h-[1.5em]">
        <span class="relative inline-block max-w-full whitespace-nowrap introductory-text">
          <span class="invisible grid" aria-hidden="true">
            <span v-for="name in allNames" :key="name" class="[grid-area:1/1]">{{ name }}</span>
          </span>
          <span class="absolute inset-0 text-center whitespace-nowrap"
            >{{ typedName
            }}<span class="typing-cursor" :class="{ blink: isTypingDone }">|</span></span
          >
        </span>
      </p>
      <p class="text-base text-center lg:text-2xl slide-up-animation min-h-[1.5em]">
        <span class="relative inline-block max-w-full whitespace-nowrap introductory-text">
          <span class="invisible grid" aria-hidden="true">
            <span v-for="job in allJobs" :key="job" class="[grid-area:1/1]">{{ job }}</span>
          </span>
          <span class="absolute inset-0 text-center whitespace-nowrap"
            >{{ typedJob
            }}<span class="typing-cursor" :class="{ blink: isJobTypingDone }">|</span></span
          >
        </span>
      </p>
      <div
        class="w-full flex flex-col lg:flex-row mt-5 gap-10 lg:gap-5 justify-center slide-up-animation"
      >
        <div class="flex items-center justify-center gap-3 text-2xl">
          <a
            :href="config.public.socialX"
            aria-label="Twitter/X link"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-primary hover:drop-shadow-[0_0_8px_rgb(var(--color-primary)/0.55)] transition-all duration-200"
          >
            <i class="fa-brands fa-x-twitter"></i>
          </a>
          <a
            :href="config.public.socialGithub"
            aria-label="GitHub link"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-primary hover:drop-shadow-[0_0_8px_rgb(var(--color-primary)/0.55)] transition-all duration-200"
          >
            <i class="fa-brands fa-github"></i>
          </a>
          <a
            :href="config.public.socialGitlab"
            aria-label="GitLab link"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-primary hover:drop-shadow-[0_0_8px_rgb(var(--color-primary)/0.55)] transition-all duration-200"
          >
            <i class="fa-brands fa-gitlab"></i>
          </a>
          <a
            :href="config.public.socialLinkedin"
            aria-label="LinkedIn link"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-primary hover:drop-shadow-[0_0_8px_rgb(var(--color-primary)/0.55)] transition-all duration-200"
          >
            <i class="fa-brands fa-linkedin"></i>
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.introductory-text {
  font-family:
    "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace;
}

.typing-cursor {
  font-weight: bold;
  color: rgb(var(--color-primary));
}

.typing-cursor.blink {
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>
