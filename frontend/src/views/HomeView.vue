<template>
  <section class="grid gap-10">
    <div class="grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50 shadow-[0_35px_100px_-45px_rgba(99,102,241,0.45)] sm:grid-cols-[1.3fr_0.95fr]">
      <div class="p-8 sm:p-10">
        <span class="inline-flex items-center rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-700">Work, organised</span>
        <div class="mt-6 space-y-5">
          <h2 class="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">A friendlier way to plan your days and projects.</h2>
          <p class="max-w-xl text-base leading-8 text-slate-600">Turn busy weeks into clear priorities. Manage your tasks in a calm workspace that helps you move confidently from idea to done.</p>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <div class="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quick setup</p>
            <p class="mt-3 text-sm leading-6 text-slate-600">Create a project, add list sections, and start assigning tasks in seconds.</p>
          </div>
          <div class="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
            <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Clear progress</p>
            <p class="mt-3 text-sm leading-6 text-slate-600">See your next actions, active work, and completed tasks at a glance.</p>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-4">
          <router-link class="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 transition hover:bg-indigo-700" to="/register">Start free</router-link>
          <router-link class="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow border border-slate-200 transition hover:bg-slate-100" to="/login">Sign in</router-link>
        </div>
      </div>

      <div class="relative overflow-hidden bg-slate-950 p-8 sm:p-10 text-white">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.35),_transparent_25%)]"></div>
        <div class="relative grid gap-6">
          <div class="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/20">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm uppercase tracking-[0.3em] text-indigo-300">Project</p>
                <h3 class="mt-3 text-2xl font-semibold">Marketing Launch</h3>
              </div>
              <span class="rounded-full bg-indigo-500 px-3 py-1 text-sm font-semibold text-white">In progress</span>
            </div>
            <div class="mt-6 space-y-3 text-sm leading-6 text-slate-300">
              <p class="rounded-3xl bg-slate-900/80 px-4 py-3">Define launch roadmap</p>
              <p class="rounded-3xl bg-slate-900/80 px-4 py-3">Review campaign assets</p>
              <p class="rounded-3xl bg-slate-900/80 px-4 py-3">Assign deadlines</p>
            </div>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-5">
              <p class="text-sm text-slate-400">Team</p>
              <p class="mt-3 text-lg font-semibold">4 members</p>
            </div>
            <div class="rounded-[1.75rem] border border-white/10 bg-slate-900/90 p-5">
              <p class="text-sm text-slate-400">Deadlines</p>
              <p class="mt-3 text-lg font-semibold">3 this week</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-3">
      <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
        <h3 class="text-xl font-semibold text-slate-950">Fast start</h3>
        <p class="mt-3 text-sm leading-7 text-slate-600">Begin with a simple structure and keep your work moving from day one.</p>
      </article>
      <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
        <h3 class="text-xl font-semibold text-slate-950">Stay focused</h3>
        <p class="mt-3 text-sm leading-7 text-slate-600">Only see what matters most so you can reduce noise and get more done.</p>
      </article>
      <article class="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
        <h3 class="text-xl font-semibold text-slate-950">Built for calm</h3>
        <p class="mt-3 text-sm leading-7 text-slate-600">A gentle interface with strong structure helps your team stay productive without stress.</p>
      </article>
    </div>
  </section>
</template>

<script setup>
</script>
