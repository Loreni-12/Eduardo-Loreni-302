import * as yup from "yup"

export const curriculoSchema = yup.object({
  nome: yup.string().required("Nome obrigatório"),
  email: yup.string().email("Email inválido").required(),
  telefone: yup.string().required(),
  cpf: yup.string().required(),
  cargo: yup.string().required(),
  resumo: yup.string().min(20),
  experiencias: yup.array().of(
    yup.object({
      empresa: yup.string().required(),
      cargo: yup.string().required(),
    })
  ),
})