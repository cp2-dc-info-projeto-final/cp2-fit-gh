# Padronização do posicionamento dos elementos — CP2FIT

## Objetivo

Uniformizar alinhamento, espaçamento, largura e comportamento responsivo das páginas sem alterar as regras de negócio ou remover funcionalidades existentes.

## Padrões aplicados

| Elemento | Padrão de posicionamento |
|---|---|
| Barra de navegação | Fixa no topo, largura total, conteúdo alinhado e menu recolhível em telas menores. |
| Conteúdo principal | Inicia abaixo da barra fixa, com espaçamento superior consistente e largura máxima centralizada. |
| Títulos de página | Alinhados à esquerda nas telas de gerenciamento; títulos de autenticação centralizados. |
| Formulários | Campos organizados em uma coluna em telas estreitas e em grade a partir de larguras maiores. |
| Ações | Botões agrupados próximos ao conteúdo relacionado, com quebra de linha em telas estreitas. |
| Listagens e cartões | Grade fluida, com uma coluna em dispositivos móveis e mais colunas quando houver espaço. |
| Alertas | Aparecem antes do formulário ou da listagem relacionada, com cores consistentes para erro e sucesso. |
| Rodapé/áreas inferiores | Não devem sobrepor conteúdo nem exigir largura fixa. |

## Regras de responsividade

- Largura mínima suportada: 320 px.
- Em dispositivos móveis, os formulários e cartões ocupam a largura disponível com margens laterais reduzidas.
- Grades passam para uma coluna em telas estreitas e ampliam progressivamente em telas médias e grandes.
- Botões e controles não devem ultrapassar a largura do contêiner.
- A barra fixa não deve cobrir o título ou o primeiro campo da página.
- A página de login utiliza altura mínima calculada abaixo da barra de navegação, evitando corte ou rolagem vertical desnecessária.
- O foco de teclado permanece visível em links, botões e campos.

## Arquivos de referência

- `src/frontend-app/src/app.css`: estilos globais, tipografia, foco, contêineres e alertas.
- `src/frontend-app/src/routes/+layout.svelte`: estrutura geral e espaçamento abaixo do menu.
- `src/frontend-app/src/components/Menu.svelte`: alinhamento e indicação da rota ativa.
- `src/frontend-app/src/routes/login/+page.svelte`: centralização do formulário de autenticação.
- `src/frontend-app/src/routes/users/+page.svelte`: alinhamento do cabeçalho e conteúdo administrativo.

## Checklist de validação visual

- [ ] Conferir Início, Entrar e Criar conta em 320 px, 768 px e 1366 px.
- [ ] Conferir menu aberto e recolhido.
- [ ] Conferir formulários de usuário, atividade e turma.
- [ ] Conferir mensagens de erro e sucesso sem sobreposição.
- [ ] Conferir tabelas/listagens sem rolagem horizontal indevida.
- [ ] Conferir foco visível ao navegar somente pelo teclado.
