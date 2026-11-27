const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

let csrfToken;
let csrfTokenRequest;

async function parseResponse(response) {
  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
}

function getErrorMessage(body) {
  if (typeof body === 'string' && body.trim()) return body;
  return body?.erro || body?.detail || body?.message || 'Erro na comunicação com o servidor.';
}

function createRequestError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function loadCsrfToken() {
  const response = await fetch(`${BASE_URL}/auth/csrf`, {
    headers: { Accept: 'application/json' },
    credentials: 'include'
  });
  const body = await parseResponse(response);

  if (!response.ok) {
    throw createRequestError(getErrorMessage(body), response.status);
  }

  if (!body?.token) {
    throw new Error('O servidor não forneceu um token de segurança.');
  }

  csrfToken = body.token;
}

async function ensureCsrfToken() {
  if (csrfToken) return;

  if (!csrfTokenRequest) {
    csrfTokenRequest = loadCsrfToken().finally(() => {
      csrfTokenRequest = null;
    });
  }

  await csrfTokenRequest;
}

async function request(endpoint, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    await ensureCsrfToken();
    headers['X-XSRF-TOKEN'] = csrfToken;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    method,
    headers,
    credentials: 'include'
  });
  const body = await parseResponse(response);

  if (!response.ok) {
    throw createRequestError(getErrorMessage(body), response.status);
  }

  return body;
}

const toFrontendUser = ({ id, nome, email, telefone }) => ({
  id,
  name: nome,
  email,
  phone: telefone
});

export const authService = {
  registrar: async ({ name, email, phone, password }) => toFrontendUser(await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ nome: name, email, telefone: phone, senha: password })
  })),
  entrar: async (email, password) => toFrontendUser(await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha: password })
  })),
  contaAtual: async () => toFrontendUser(await request('/auth/me')),
  sair: () => request('/auth/logout', { method: 'POST' })
};

export const clienteService = {
  listar: () => request('/clientes'),
  criar: (cliente) => request('/clientes', { method: 'POST', body: JSON.stringify(cliente) }),
  atualizar: (id, cliente) => request(`/clientes/${id}`, { method: 'PUT', body: JSON.stringify(cliente) }),
  excluir: (id) => request(`/clientes/${id}`, { method: 'DELETE' })
};
