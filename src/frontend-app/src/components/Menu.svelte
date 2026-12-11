<script lang="ts">
  import { Navbar, NavBrand, NavLi, NavUl, NavHamburger, Heading} from "flowbite-svelte";
  import { onMount } from "svelte";
  import { logout, getCurrentUser, getToken, type User } from "$lib/auth";
  import { goto } from "$app/navigation";
  import { ArrowRightToBracketOutline } from "flowbite-svelte-icons";
  import { page } from "$app/stores";
  
  let user: User | null = null;
  let hasToken = false;
  let loadingUser = false;
  let authRequestId = 0;

  // Verifica token sincronamente (instantâneo)
  async function updateAuthStatus() {
    hasToken = getToken() !== null;

    if (!hasToken) {
      user = null;
      loadingUser = false;
      return;
    }

    if (user || loadingUser) {
      return;
    }

    loadingUser = true;
    const requestId = ++authRequestId;

    try {
      const userData = await getCurrentUser();
      if (requestId !== authRequestId) {
        return;
      }
      user = userData;
      hasToken = userData !== null;
    } catch {
      if (requestId !== authRequestId) {
        return;
      }
      user = null;
      hasToken = false;
    } finally {
      if (requestId === authRequestId) {
        loadingUser = false;
      }
    }
  }

  function navClass(path: string) {
    const active = path === '/' ? $page.url.pathname === '/' : $page.url.pathname.startsWith(path);
    return `rounded-lg px-4 py-2 text-base font-semibold transition-colors ${active ? 'bg-primary-100 text-primary-800' : 'text-slate-700 hover:bg-slate-100 hover:text-primary-700'}`;
  }

  // Reativo à mudança de página
  $: if ($page.url.pathname) {
    void updateAuthStatus();
  }

  onMount(() => {
    void updateAuthStatus();
  });

  // função para logout (só apaga o token)
  async function handleLogout() {
    try {
      authRequestId += 1;
      await logout();
      user = null;
      hasToken = false;
      loadingUser = false;
      goto('/login');
    } catch (error) {
      console.error('Erro ao encerrar a sessão:', error);
      user = null;
      hasToken = false;
      goto('/login');
    }
  }
</script>

<div class="w-full">
  <Navbar class="fixed start-0 top-0 z-30 w-full border-b border-slate-200 bg-white px-2 py-2.5 shadow-sm sm:px-4">
    <NavBrand href="/">
      <img src="/images/cp2fit-logo.png" class="me-3 h-12 w-28 object-contain sm:h-14 sm:w-36" alt="Logo CP2 Fit — Saúde, Esporte, Futuro" />
    </NavBrand>
    <NavHamburger />
    <NavUl>
      <NavLi href="/" class={navClass('/')} aria-current={$page.url.pathname === '/' ? 'page' : undefined}>Início</NavLi>
     
      {#if hasToken}
        {#if user} <!-- se existir usuário é porque conseguiu logar-->
        <NavLi href="/edição" class={navClass('/edição')} aria-current={$page.url.pathname.startsWith('/edição') ? 'page' : undefined}>Perfil</NavLi>
          {#if user.role === 'admin'} <!-- só exibe menu usuários para admin-->
            <NavLi href="/users" class={navClass('/users')} aria-current={$page.url.pathname.startsWith('/users') ? 'page' : undefined}>Usuários</NavLi>
          {/if}
          {#if user.role === 'admin'}
            <NavLi href="/atividades" class={navClass('/atividades')} aria-current={$page.url.pathname.startsWith('/atividades') ? 'page' : undefined}>Atividades</NavLi>
          {/if}
        {#if user.role === 'professor' || user.role === 'admin' || user.role === 'user'}
        <NavLi href="/turmas" class={navClass('/turmas')} aria-current={$page.url.pathname.startsWith('/turmas') ? 'page' : undefined}>Turmas</NavLi>
        {/if}
          <NavLi>
            <div class="flex items-center">
              <span class="text-slate-600 px-3 py-2">Olá, {user.login}</span>
              <button 
                class="ml-2 rounded-lg bg-primary-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-400"
                on:click={handleLogout}
              >
                <ArrowRightToBracketOutline class="w-4 h-4" />
                Sair
              </button>
            </div>
          </NavLi>
        {:else if loadingUser}
          <NavLi class="text-sm font-semibold px-4 py-2 text-slate-600">Carregando...</NavLi>
        {:else}
          <NavLi href="/login" class={navClass('/login')} aria-current={$page.url.pathname.startsWith('/login') ? 'page' : undefined}>Entrar</NavLi>
        {/if}
      {:else}
        <!-- se não tem token, exibe botão de login-->
        <NavLi href="/login" class={navClass('/login')} aria-current={$page.url.pathname.startsWith('/login') ? 'page' : undefined}>Entrar</NavLi>
      {/if}
    </NavUl>
  </Navbar>
</div>
