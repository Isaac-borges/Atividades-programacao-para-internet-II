// Interpreta o contrato de erro da API sem depender do DOM.
export function renderApiError(body) {
  const error = body?.error;

  const message = typeof error?.message === "string"
    ? error.message
    : "Não foi possível concluir a operação";

  const details = error?.details;

  const fieldMessages = details && typeof details === "object"
    ? Object.values(details)
        .flat()
        .filter(value => typeof value === "string")
    : [];

  return [message, ...fieldMessages].join(" — ");
}
