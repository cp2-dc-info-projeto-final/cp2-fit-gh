<script lang="ts">
  import { Card, Button, Input, Label, Alert } from "flowbite-svelte";
  import { goto } from "$app/navigation";
  import { login as authLogin } from "$lib/auth";
  
  let login = '';
  let password = '';
  let loading = false;
  let error = '';
  
  async function handleCadastro() {
    await goto('/cadastro');
  }

  async function handleLogin() {
    if (!login || !password) {
      error = 'Preencha o login e a senha para continuar.';
      return;
    }

    loading = true;
    error = '';

    try {
      const result = await authLogin({ login, password });
      
      if (result.success) {
        await goto('/');
      } else {
        error = result.message || 'Login ou senha incorretos. Verifique os dados e tente novamente.';
      }
    } catch (err) {
      error = 'Não foi possível realizar o login. Verifique sua conexão e tente novamente.';
      console.error('Erro no login:', err);
    } finally {
      loading = false;
    }
  }


</script>

<svelte:head>
  <title>Entrar | CP2FIT</title>
</svelte:head>

<div class="flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center bg-slate-50 p-4">
  <div class="w-full max-w-sm">
    <h2 class="text-center text-3xl font-extrabold text-gray-900 mb-6">
      Login
    </h2>
    
    <Card class="p-6 w-full">
      <form on:submit|preventDefault={handleLogin} class="space-y-6">
          <div>
            <Label for="login" class="mb-2">Login</Label>
            <Input
              id="login"
              type="text"
              bind:value={login}
              placeholder="Digite seu login"
              required
            />
          </div>

          <div>
            <Label for="password" class="mb-2">Senha</Label>
            <Input
              id="password"
              type="password"
              bind:value={password}
              placeholder="Digite sua senha"
              required
            />
          </div>

          {#if error}
            <Alert color="red" class="mb-4">
              {error}
            </Alert>
          {/if}

          <Button 
            type="submit"
            class="w-full" 
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>


    <Button type="button" color="light" class="w-full" onclick={handleCadastro}>Criar conta</Button>

      </form>
    </Card>
  </div>
</div>
