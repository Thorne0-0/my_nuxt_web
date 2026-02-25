<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const { headerLinks } = useHeaderLinks();
const { track } = useAnalytics();

const route = useRoute();

/**
 *  logo 右键菜单
 */
const logoContextMenuItems = [
  [
    {
      label: "我被右击啦！！",
      icon: "i-simple-icons-nuxtdotjs",
    },
  ],
  // [{
  //   label: 'Copy logo as SVG',
  //   icon: 'i-simple-icons-nuxtdotjs',
  //   onSelect() {
  //     track('Logo Action', { action: 'Copy SVG' })
  //     if (logo.value) {
  //       copy(logo.value.$el.outerHTML, {
  //         title: 'Nuxt logo copied as SVG',
  //         description: 'You can now paste it into your project',
  //         icon: 'i-lucide-circle-check',
  //         color: 'success'
  //       })
  //     }
  //   }
  // }],
  // [{
  //   label: 'Browse design kit',
  //   icon: 'i-lucide-shapes',
  //   to: '/design-kit',
  //   onSelect: () => track('Logo Action', { action: 'Browse Design Kit' })
  // }]
];

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Docs",
    to: "/docs/getting-started",
    active: route.path.startsWith("/docs/getting-started"),
  },
  {
    label: "Components",
    to: "/docs/components",
    active: route.path.startsWith("/docs/components"),
  },
  {
    label: "Figma",
    to: "https://go.nuxt.com/figma-ui",
    target: "_blank",
  },
  {
    label: "Releases",
    to: "https://github.com/nuxt/ui/releases",
    target: "_blank",
  },
]);

/**
 * @description 埋点 点击搜索时触发
 */
function trackSearchOpen() {
  track("Search Opened");
}

/**
 * @description 埋点 点击github跳转时触发
 */
function trackGitHubClick() {
  track("Header Action", { action: "Open GitHub" });
}
</script>

<template>
  <UHeader :ui="{ left: 'min-w-0 items-end' }" class="flex flex-col">
    <template #title>
      <NuxtLink to="/" aria-label="Back to home">
        <UContextMenu :items="logoContextMenuItems" size="xs">
          <AppLogo ref="logo" class="block w-auto h-6" />
        </UContextMenu>
      </NuxtLink>

      <!-- <VersionMenu /> -->
    </template>
    <UNavigationMenu
      :items="
        headerLinks.map((link) => {
          if (link.to.startsWith('/docs')) {
            return { ...link, children: [] };
          }
          return link;
        })
      "
      variant="link"
      content-orientation="vertical"
      :ui="{ linkLeadingIcon: 'hidden' }"
    />

    <template #right>
      <UTooltip text="Search" :kbds="['meta', 'K']">
        <UContentSearchButton @click="trackSearchOpen" />
        搜索
      </UTooltip>

      <!-- 切换主题 -->
      <UColorModeButton />

      <!-- github跳转 -->
      <UTooltip text="GitHub Stars">
        <UButton
          icon="i-simple-icons-github"
          to="https://github.com/Thorne0-0"
          target="_blank"
          variant="ghost"
          color="neutral"
          square
          aria-label="Nuxt on GitHub"
          :ui="{
            label: 'hidden sm:inline-flex',
          }"
          @click="trackGitHubClick"
        />
      </UTooltip>
    </template>
  </UHeader>
</template>

<style scoped>
@media (min-width: 1024px) {
  .root {
    --ui-header-height: 192px;
  }
}
</style>
