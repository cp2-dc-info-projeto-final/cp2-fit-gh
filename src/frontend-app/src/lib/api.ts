import axios, { type AxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios';
import { removeToken } from './auth';

export interface ApiFieldError {
  field: string;
  message: string;
  code?: string;
}

export interface ApiSuccess<T> {
  success: true;
  message?: string;
  data?: T;
}

export interface ApiFailure {
  success: false;
  message: string;
  errors: ApiFieldError[];
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

/** Padroniza mensagens exibidas ao usuário em português brasileiro. */
export function mensagemErroPtBr(mensagem: unknown, status?: number): string {
  const texto = typeof mensagem === 'string' ? mensagem.trim() : '';
  const normalizado = texto.toLocaleLowerCase('pt-BR');

  const mensagensConhecidas: Record<string, string> = {
    'network error': 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
    'failed to fetch': 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
    'timeout of 0ms exceeded': 'O servidor demorou para responder. Tente novamente.',
    'internal server error': 'Ocorreu um erro interno. Tente novamente mais tarde.',
    'not found': 'O conteúdo solicitado não foi encontrado.',
    'unauthorized': 'Sua sessão expirou. Entre novamente para continuar.',
    'forbidden': 'Você não tem permissão para realizar esta ação.',
    'bad request': 'Não foi possível concluir a solicitação. Verifique os dados informados.',
    'conflict': 'Não foi possível concluir a ação porque há um conflito com os dados existentes.',
    'request failed with status code 400': 'Não foi possível concluir a solicitação. Verifique os dados informados.',
    'request failed with status code 401': 'Sua sessão expirou. Entre novamente para continuar.',
    'request failed with status code 403': 'Você não tem permissão para realizar esta ação.',
    'request failed with status code 404': 'O conteúdo solicitado não foi encontrado.',
    'request failed with status code 409': 'Não foi possível concluir a ação porque há um conflito com os dados existentes.',
    'request failed with status code 500': 'Ocorreu um erro interno. Tente novamente mais tarde.',
    'email é obrigatório': 'O e-mail é obrigatório.',
    'login, email, senha são obrigatórios': 'Login, e-mail e senha são obrigatórios.',
    'login, e-mail, senha são obrigatórios': 'Login, e-mail e senha são obrigatórios.',
    'email já está em uso': 'Este e-mail já está em uso.',
    'email já existe': 'Este e-mail já está em uso.',
    'login já existe': 'Este login já está em uso.',
    'login já está em uso': 'Este login já está em uso.',
    'data de nascimento é obrigatória': 'A data de nascimento é obrigatória.',
    'senha deve ter pelo menos 6 caracteres.': 'A senha deve ter pelo menos 6 caracteres.',
    'token não fornecido': 'Sua sessão não foi identificada. Entre novamente.',
    'token inválido': 'Sua sessão é inválida ou expirou. Entre novamente.',
    'acesso negado: requer privilégios de administrador': 'Acesso permitido somente a administradores.',
    'erro de conexão com o servidor': 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
    'erro interno do servidor': 'Ocorreu um erro interno. Tente novamente mais tarde.',
    'usuário não encontrado': 'Usuário não encontrado.',
    'credenciais inválidas': 'Login ou senha incorretos. Verifique os dados e tente novamente.',
    'erro ao listar turmas.': 'Não foi possível carregar as turmas. Tente novamente.',
    'erro ao listar alunos.': 'Não foi possível carregar os alunos. Tente novamente.',
    'erro ao listar professores.': 'Não foi possível carregar os professores. Tente novamente.',
    'erro ao listar atividades.': 'Não foi possível carregar as atividades. Tente novamente.'
  };

  if (mensagensConhecidas[normalizado]) return mensagensConhecidas[normalizado];
  if (!texto) {
    if (!status) return 'Ocorreu um erro inesperado. Tente novamente.';
    if (status === 400) return 'Não foi possível concluir a solicitação. Verifique os dados informados.';
    if (status === 401) return 'Sua sessão expirou. Entre novamente para continuar.';
    if (status === 403) return 'Você não tem permissão para realizar esta ação.';
    if (status === 404) return 'O conteúdo solicitado não foi encontrado.';
    if (status >= 500) return 'Ocorreu um erro interno. Tente novamente mais tarde.';
    return 'Não foi possível concluir a solicitação. Tente novamente.';
  }

  // Mensagens da aplicação em português são preservadas; respostas técnicas em inglês
  // recebem um texto seguro e padronizado para não aparecerem parcialmente traduzidas.
  const pareceIngles = /\b(error|failed|failure|invalid|unauthorized|forbidden|not found|request|server|network|timeout|cannot|unable)\b/i.test(texto);
  if (pareceIngles) return status && status >= 500
    ? 'Ocorreu um erro interno. Tente novamente mais tarde.'
    : 'Não foi possível concluir a solicitação. Verifique os dados e tente novamente.';

  return texto
    .replace(/\bEmail\b/g, 'e-mail')
    .replace(/\bemail\b/g, 'e-mail')
    .replace(/\bDeletar\b/g, 'Excluir')
    .replace(/\bdeletar\b/g, 'excluir');
}

// Cria uma instância global do axios para API backend na porta 3000
const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: true, // Útil para CORS com cookies/sessão
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor para adicionar automaticamente o token Bearer
api.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = sessionStorage.getItem('auth_token');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Interceptor para lidar com respostas 401 (token expirado)
api.interceptors.response.use(
  (response: AxiosResponse) => {
    const body = response.data;
    if (body && typeof body === 'object' && body.success === false) {
      body.message = mensagemErroPtBr(body.message, response.status);
      if (Array.isArray(body.errors)) {
        body.errors = body.errors.map((item: ApiFieldError) => ({
          ...item,
          message: mensagemErroPtBr(item.message, response.status)
        }));
      }
    }
    return response;
  },
  (error: AxiosError) => {
    const body = error.response?.data as ApiFailure | undefined;
    if (body && typeof body === 'object') {
      body.message = mensagemErroPtBr(body.message, error.response?.status);
      if (Array.isArray(body.errors)) {
        body.errors = body.errors.map((item) => ({
          ...item,
          message: mensagemErroPtBr(item.message, error.response?.status)
        }));
      }
    } else if (!error.response) {
      (error as any).message = mensagemErroPtBr('network error');
    }

    if (error.response?.status === 401 && typeof window !== 'undefined') {
      // Token inválido ou expirado, remover usando função centralizada
      removeToken();
      // Redirecionar para login se não estiver na página de login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
