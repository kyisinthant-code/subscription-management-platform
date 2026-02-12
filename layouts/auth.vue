<template>
  <div class="min-h-screen bg-ink-950 px-4 py-16 text-white">
    <div class="mx-auto flex max-w-5xl flex-col gap-10 lg:grid lg:grid-cols-[1.2fr_1fr]">
      <div class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
            <span class="font-display text-xl">S</span>
          </div>
          <div>
            <p class="font-display text-2xl">SubscriptIQ</p>
            <p class="text-sm text-white/70">Subscription clarity for revenue teams</p>
          </div>
        </div>
        <h1 class="font-display text-4xl leading-tight">
          Own churn, forecast growth, and keep every subscription on track.
        </h1>
        <p class="text-white/70">
          A role-based analytics workspace for B2B SaaS operators. Track MRR movements, intervene early, and ship
          smarter subscription journeys.
        </p>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p class="text-sm font-semibold">99.8% uptime</p>
            <p class="text-xs text-white/60">Ops SLA across billing workflows.</p>
          </div>
          <div class="rounded-2xl border border-white/15 bg-white/5 p-4">
            <p class="text-sm font-semibold">Role-ready</p>
            <p class="text-xs text-white/60">Admin and user views at launch.</p>
          </div>
        </div>
      </div>
      <div class="rounded-3xl bg-white p-8 text-ink-900 shadow-soft">
        <slot />
      </div>
    </div>
  </div>
</template>
