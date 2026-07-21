// src/lib/apiHojaIngresos.js
import { buildQuery, http } from "./apiClient";

const BASE_URL = "/hojaingresos/api/hoja-ingresos";

// Este proyecto es de un solo dealer: VW Orizaba. El backend público
// necesita el parámetro `agencia` en TODAS las llamadas (list, get,
// patch) para saber a qué registros dejarte entrar.
const AGENCIA = "VW Orizaba";

export const apiHojaIngresos = {
  list: (params = {}) => http(`${BASE_URL}/${buildQuery({ agencia: AGENCIA, ...params })}`),

  get: (id) => http(`${BASE_URL}/${id}/${buildQuery({ agencia: AGENCIA })}`),

  patch: (id, payload) =>
    http(`${BASE_URL}/${id}/${buildQuery({ agencia: AGENCIA })}`, {
      method: "PATCH",
      body: payload,
    }),
};