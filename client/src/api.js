const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    payload = await response.json();
  }

  if (!response.ok) {
    throw new Error(payload?.error || `Permintaan gagal dengan kode ${response.status}.`);
  }

  return payload;
}

export function fetchPortfolio() {
  return request('/portfolio');
}

export function updateProfile(profileUpdates) {
  return request('/profile', {
    method: 'PUT',
    body: JSON.stringify(profileUpdates)
  });
}

export function createWork(workPayload) {
  return request('/works', {
    method: 'POST',
    body: JSON.stringify(workPayload)
  });
}

export function updateWork(id, workPayload) {
  return request(`/works/${id}`, {
    method: 'PUT',
    body: JSON.stringify(workPayload)
  });
}

export function deleteWork(id) {
  return request(`/works/${id}`, {
    method: 'DELETE'
  });
}

export function fetchMessages() {
  return request('/messages');
}

export function sendMessage(messagePayload) {
  return request('/messages', {
    method: 'POST',
    body: JSON.stringify(messagePayload)
  });
}

export function deleteMessage(id) {
  return request(`/messages/${id}`, {
    method: 'DELETE'
  });
}
