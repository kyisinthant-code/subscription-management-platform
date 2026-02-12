<template>
  <div class="min-h-screen">
    <AppTopbar />
    <main class="mx-auto grid w-full max-w-6xl gap-6 px-4 pb-24 pt-8 lg:grid-cols-[220px_1fr]">
      <AppSidebar />
      <section class="min-w-0">
        <slot />
      </section>
    </main>
    <AppMobileNav />
  </div>
</template>
