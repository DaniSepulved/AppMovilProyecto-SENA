// const API_BASE_URL = 'http://192.168.1.4:8080/api';
// const API_BASE_URL = 'http://192.168.1.7:8080/api';
const API_BASE_URL = 'https://proyecto-sena-9lzp.onrender.com/api';

export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Credenciales inválidas');
  }

  return await res.json(); // devuelve { token, email, role }
}

export async function registerUser(nombre, apellido, email, password) {
  const res = await fetch(`${API_BASE_URL}/usuarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, apellido, email, password }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Error al registrar usuario');
  }

  return await res.json();
}
