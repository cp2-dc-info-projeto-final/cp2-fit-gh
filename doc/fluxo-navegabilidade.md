# Fluxo de navegabilidade — CP2FIT

Este documento registra os caminhos entre as telas existentes no frontend. O menu apresenta opções de acordo com a autenticação e o perfil do usuário; páginas administrativas devem permanecer protegidas também no backend.

## Rotas identificadas

| Tela | Rota | Acesso/objetivo |
|---|---|---|
| Início | `/` | Visitante e usuário autenticado; apresenta o acesso principal. |
| Entrar | `/login` | Visitante; autenticação. |
| Criar conta | `/cadastro` | Visitante; cadastro de usuário. |
| Perfil | `/edição` | Usuário autenticado; formulário de perfil existente no projeto. |
| Usuários | `/users` | Administrador; consulta e gerenciamento. |
| Novo usuário | `/users/new` | Administrador; cadastro administrativo. |
| Editar usuário | `/users/edit/:id` | Administrador; edição de cadastro. |
| Atividades | `/atividades` | Administrador; gerenciamento de atividades. |
| Turmas | `/turmas` | Aluno, professor e administrador, com ações conforme o perfil. |

## Regras de navegação

1. O visitante pode acessar Início, Entrar e Criar conta.
2. Após autenticar, o menu apresenta Perfil e Turmas.
3. O administrador também visualiza Usuários e Atividades.
4. Aluno acessa Turmas para consultar disponibilidade, inscrever-se ou cancelar sua inscrição.
5. Professor acessa Turmas para consultar suas turmas e os alunos inscritos.
6. Administrador acessa Turmas para criar, consultar, editar e excluir turmas.
7. A ação Sair encerra a sessão local e direciona para Entrar.
8. Uma rota protegida sem sessão válida direciona para Entrar; perfil sem permissão retorna mensagem de acesso negado.
9. O item correspondente à rota atual fica visualmente destacado no menu.
10. Em telas estreitas, o menu recolhível mantém as mesmas opções e a área principal ocupa a largura disponível sem rolagem horizontal.

## Fluxo visual

O diagrama completo está em `doc/diagramas/fluxo-navegabilidade.mmd`.

## Critérios de aceite

- Cada opção do menu leva à rota indicada na tabela.
- Opções administrativas não aparecem para aluno ou professor.
- O acesso direto por URL continua protegido por validação de sessão/perfil.
- A opção ativa é identificável visualmente e por tecnologia assistiva (`aria-current`).
- A navegação pode ser utilizada por teclado e em viewport móvel.
- O retorno de uma sessão expirada leva à tela de login, com mensagem em português brasileiro.
