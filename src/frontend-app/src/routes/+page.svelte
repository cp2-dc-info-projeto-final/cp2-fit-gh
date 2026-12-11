<script lang="ts">
	import { Heading, P, Button } from 'flowbite-svelte';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
  	import { getCurrentUser } from '$lib/auth';
  

	let usuarioLogado = false;

	onMount(async () => {
		const user = await getCurrentUser();
		if (user) {
			usuarioLogado = true;
		}
	});
  
	async function handleAcao() {
	  if (usuarioLogado) {
		// usuário logado
		await goto('/turmas');
	  } else {
		// usuário não logado
		await goto('/login');
	  }
	}
  </script>
  
  <div class="mx-auto max-w-4xl rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 sm:p-12">
	<Heading
	  tag="h2"
	  class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
	>
	  Bem-vindo ao CP2FIT
	</Heading>
  
	<P class="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-6 text-justify">
	  O CP2FIT conecta alunos a atividades físicas oferecidas no ambiente escolar. Consulte as turmas disponíveis e faça sua inscrição de forma simples.
	  <br /><br />
	  Acesse sua conta ou faça seu cadastro para conhecer as atividades disponíveis.
	</P>
  

	<Button
	  size="lg"
	  color={usuarioLogado ? 'green' : 'blue'}
	  onclick={handleAcao}
	>
	  {#if usuarioLogado}
		Fazer Matrícula
	  {:else}
		Faça Login para se Matricular
	  {/if}
	</Button>
  </div>