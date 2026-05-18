import { mockCurriculos } from "./mock"

export const getCurriculos = () => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem("curriculos")
  return data ? JSON.parse(data) : mockCurriculos
}

export const saveCurriculo = (curriculo: any) => {
  const lista = getCurriculos()
  const novo = { ...curriculo, id: Date.now() }
  localStorage.setItem("curriculos", JSON.stringify([...lista, novo]))
}