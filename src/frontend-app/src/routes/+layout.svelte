<script lang="ts">
  import '../app.css';
  import Menu from '../components/Menu.svelte';

  let { children } = $props();
</script>

<div class="min-h-screen w-full bg-slate-50 dark:bg-slate-900">
  <Menu />
  <main class="mx-auto w-full px-4 pb-10 pt-24 sm:px-6 lg:px-8">
    {@render children()}
  </main>
</div>
