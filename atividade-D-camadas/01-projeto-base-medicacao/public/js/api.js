/** Camada de comunicação: único módulo que chama fetch. */
const MEDICATIONS_URL = "/api/medications";

async function checkResponse(response) {
  if (response.ok) return;

  const body = await response.json().catch(() => null);

  const error = new Error(
    body?.error?.message ??
    `Não foi possível concluir a operação (HTTP ${response.status})`
  );

  error.body = body;
  error.statusCode = response.status;

  throw error;
}

export async function listMedications() {
  const response = await fetch(MEDICATIONS_URL);

  await checkResponse(response);

  return response.json();
}

export async function createMedication(medication) {
  const response = await fetch(MEDICATIONS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medication),
  });

  await checkResponse(response);

  return response.json();
}

export async function getMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`);

  await checkResponse(response);

  return response.json();
}

export async function removeMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`, {
    method: "DELETE",
  });

  await checkResponse(response);

  return true;
}
