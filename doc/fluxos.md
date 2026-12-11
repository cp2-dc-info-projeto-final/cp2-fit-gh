# Fluxos principais e alternativos — CP2FIT

Os fluxos abaixo foram redigidos com base nas telas e rotas encontradas no código.

## FL01 — Cadastro de usuário

**Ator:** Visitante.

**Fluxo principal**
1. O visitante seleciona “Criar conta” na tela de login.
2. O sistema apresenta o formulário com login, e-mail, senha e data de nascimento.
3. O visitante preenche os campos e envia o formulário.
4. O frontend valida os campos obrigatórios e o tamanho mínimo de senha.
5. A API valida e registra o usuário.
6. O sistema informa o resultado da operação e direciona para a área correspondente.

**Fluxos alternativos**
- **A1 — Campos obrigatórios ausentes:** o sistema solicita o preenchimento dos campos.
- **A2 — Senha menor que o mínimo:** o sistema informa que a senha deve ter pelo menos seis caracteres.
- **A3 — Dados rejeitados pela API:** o sistema apresenta a mensagem retornada pelo backend.
- **A4 — Falha de comunicação:** o sistema informa que não foi possível concluir o cadastro.

## FL02 — Login

**Ator:** Visitante.

**Fluxo principal**
1. O visitante abre a tela de login.
2. Informa login e senha.
3. O frontend envia as credenciais à API.
4. A API valida as credenciais.
5. Em caso de sucesso, o token é armazenado pelo frontend.
6. O usuário é direcionado para a página inicial autenticada.

**Fluxos alternativos**
- **A1 — Campos vazios:** o sistema solicita o preenchimento de login e senha.
- **A2 — Credenciais inválidas:** o sistema apresenta a mensagem de autenticação retornada pela API.
- **A3 — Servidor indisponível:** o sistema informa falha de conexão.

## FL03 — Inscrição em turma

**Ator:** Aluno autenticado.

**Fluxo principal**
1. O aluno acessa a página “Turmas”.
2. O sistema consulta as turmas públicas ativas.
3. O aluno verifica atividade, professor, dia, horário e vagas restantes.
4. O aluno seleciona “Inscrever-se”.
5. O backend confirma que o usuário é aluno, que a turma e atividade estão ativas, que há vaga e que não existe inscrição anterior.
6. O backend registra a inscrição.
7. O sistema apresenta confirmação e atualiza a lista.

**Fluxos alternativos**
- **A1 — Usuário não é aluno:** a API rejeita a operação.
- **A2 — Turma inexistente:** a API informa que a turma não foi encontrada.
- **A3 — Turma ou atividade inativa:** a inscrição é recusada.
- **A4 — Inscrição duplicada:** o sistema informa que o aluno já está inscrito.
- **A5 — Vagas esgotadas:** o sistema informa que não há vagas disponíveis.
- **A6 — Erro interno:** o sistema informa que não foi possível realizar a inscrição.

## FL04 — Cancelamento de inscrição

**Ator:** Aluno autenticado.

**Fluxo principal**
1. O aluno acessa “Turmas”.
2. O sistema identifica as turmas nas quais o aluno está inscrito.
3. O aluno seleciona “Cancelar inscrição”.
4. O backend remove a inscrição do aluno naquela turma.
5. O sistema apresenta confirmação e atualiza os dados.

**Fluxos alternativos**
- **A1 — Usuário não é aluno:** a API rejeita a operação.
- **A2 — Inscrição não encontrada:** a API informa que não há inscrição correspondente.
- **A3 — Falha de comunicação:** o sistema informa que não foi possível cancelar.

## FL05 — Gerenciamento de turma

**Ator:** Administrador.

**Fluxo principal**
1. O administrador acessa “Turmas”.
2. Seleciona “Nova turma” ou a opção de edição de uma turma existente.
3. Informa nome, atividade, professor, dia da semana, horários, vagas e alunos.
4. O frontend valida os campos e envia os dados.
5. O backend valida referências, professor e quantidade de vagas.
6. O sistema grava a operação e atualiza a listagem.

**Fluxos alternativos**
- **A1 — Usuário sem permissão:** a API retorna acesso negado.
- **A2 — Atividade ou professor inválido:** o backend rejeita o cadastro.
- **A3 — Quantidade de vagas fora do intervalo:** o backend exige valor inteiro entre 1 e 200.
- **A4 — Redução de vagas abaixo do total de inscritos:** a alteração é recusada.
- **A5 — Nome duplicado:** o sistema informa que já existe turma com esse nome.
- **A6 — Erro no banco:** o sistema informa que não foi possível salvar.

## FL06 — Gerenciamento de atividades

**Ator:** Administrador.

**Fluxo principal**
1. O administrador acessa “Atividades”.
2. Consulta a lista de atividades e professores.
3. Seleciona nova atividade ou edição.
4. Informa nome, descrição, professor responsável e situação.
5. O sistema valida e grava os dados.
6. A listagem é atualizada.

**Fluxos alternativos**
- **A1 — Campos obrigatórios ausentes:** o sistema solicita nome e professor.
- **A2 — Nome duplicado:** o sistema informa o conflito.
- **A3 — Atividade vinculada a turma:** a exclusão é impedida.
- **A4 — Usuário sem permissão:** a API retorna acesso negado.

## FL07 — Consulta de turmas pelo professor

**Ator:** Professor.

**Fluxo principal**
1. O professor entra no sistema.
2. Acessa “Turmas”.
3. O sistema lista somente as turmas sob responsabilidade do professor.
4. O professor seleciona “Ver alunos”.
5. O sistema apresenta os alunos inscritos.

**Fluxos alternativos**
- **A1 — Turma não pertence ao professor:** a API nega a consulta.
- **A2 — Nenhum aluno inscrito:** o sistema informa que não há alunos inscritos.
- **A3 — Falha de comunicação:** o sistema apresenta mensagem de erro.
