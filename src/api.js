export const API_BASE_URL = 'https://interim-assesment-baba-ali27-2.onrender.com/api';

async function handleResponse(response) {
  const contentType = response.headers.get('content-type');
  const data = contentType && contentType.includes('application/json')
    ? await response.json()
    : { message: await response.text() };

  if (!response.ok) {
    const error = data?.message || response.statusText || 'Request failed';
    throw new Error(error);
  }

  return data;
}

export async function registerUser({ name, email, password }) {
  return handleResponse(
    await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
      credentials: 'include',
    })
  );
}

export async function loginUser({ email, password }) {
  return handleResponse(
    await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    })
  );
}

export async function logoutUser() {
  return handleResponse(
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    })
  );
}

export async function fetchProfile() {
  return handleResponse(
    await fetch(`${API_BASE_URL}/auth/profile`, {
      credentials: 'include',
    })
  );
}

export async function getAllCryptos() {
  return handleResponse(
    await fetch(`${API_BASE_URL}/crypto`, {
      credentials: 'include',
    })
  );
}

export async function getTopGainers() {
  return handleResponse(
    await fetch(`${API_BASE_URL}/crypto/gainers`, {
      credentials: 'include',
    })
  );
}

export async function getNewListings() {
  return handleResponse(
    await fetch(`${API_BASE_URL}/crypto/new`, {
      credentials: 'include',
    })
  );
}
