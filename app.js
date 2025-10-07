const API_BASE = 'https://todoapitest.juansegaliz.com';

const $ = (id) => document.getElementById(id);
const out = (id, data) => {
  const el = $(id);
  if (!el) return;
  if (data instanceof Error) {
    el.textContent = ` ${data.message}`;
  } else {
    el.textContent = typeof data === 'string'
      ? data
      : JSON.stringify(data, null, 2);
  }
};

async function request(method, path, body=null) {
  const url = `${API_BASE}${path}`;
  const headers = { 'Accept': 'application/json' };
  const opts = { method, headers };
  if (body !== null) {
    headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  let res;
  try { res = await fetch(url, opts); }
  catch { throw new Error('No se pudo conectar con la API.'); }

  const text = await res.text();
  let data; try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const msg = typeof data === 'string' ? data : JSON.stringify(data);
    throw new Error(`[${res.status}] ${msg}`);
  }
  return data ?? { code: res.status, message: 'OK' };
}

const clampPriority = (n) => Math.min(Math.max(parseInt(n ?? 3, 10) || 3, 1), 3);

// Listar
$('btnList').addEventListener('click', async () => {
  const el = $('listQuery');
  const qp = el && el.value ? el.value.trim() : '';
  try {
    const data = await request('GET', `/todos${qp}`);
    out('listOut', data);
  } catch (e) { out('listOut', e); }
});

// Obtener por ID
$('btnGet').addEventListener('click', async () => {
  const id = $('getId').value.trim();
  if (!id) return out('getOut', new Error('Debes escribir un ID'));
  try {
    const data = await request('GET', `/todos/${encodeURIComponent(id)}`);
    out('getOut', data);
  } catch (e) { out('getOut', e); }
});

// Crear
$('btnCreate').addEventListener('click', async () => {
  const title = $('cTitle').value.trim();
  const isCompleted = $('cDone').checked;
  const priority = clampPriority($('cPriority').value);
  if (!title) return out('createOut', new Error('Escribe un título'));
  const body = { title, isCompleted, priority };
  try {
    const data = await request('POST', `/todos`, body);
    out('createOut', data);
  } catch (e) { out('createOut', e); }
});

// Actualizar
$('btnUpdate').addEventListener('click', async () => {
  const id = $('uId').value.trim();
  if (!id)  return out('updateOut', new Error('Debes escribir un ID'));
  const title = $('uTitle').value.trim();
  if (!title) return out('updateOut', new Error('Escribe el título'));
  const isCompleted = $('uDone').checked;
  const priority = clampPriority($('uPriority').value);
  const body = { title, isCompleted, priority };
  try {
    const data = await request('PUT', `/todos/${encodeURIComponent(id)}`, body);
    out('updateOut', data);
  } catch (e) { out('updateOut', e); }
});

// Eliminar
$('btnDelete').addEventListener('click', async () => {
  const id = $('dId').value.trim();
  if (!id) return out('deleteOut', new Error('Debes escribir un ID'));
  try {
    const data = await request('DELETE', `/todos/${encodeURIComponent(id)}`);
    out('deleteOut', data);
  } catch (e) { out('deleteOut', e); }
});
