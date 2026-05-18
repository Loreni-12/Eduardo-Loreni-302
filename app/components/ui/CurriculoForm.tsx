"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { curriculoSchema } from "@/lib/schemas"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function CurriculoForm({ onSubmit }: any) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(curriculoSchema),
    defaultValues: {
      experiencias: [{ empresa: "", cargo: "" }]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experiencias"
  })

  const submit = (data: any) => {
    try {
      onSubmit(data)
      toast.success("Currículo salvo com sucesso!")
    } catch (err: any) {
      toast.error(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6 bg-white p-6 rounded-xl shadow-lg border border-blue-100">

      <div className="border-b border-blue-100 pb-4">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">📋 Dados Pessoais</h2>
        
        <div className="space-y-4">
          <div>
            <Input placeholder="Nome completo" {...register("nome")} />
            {errors.nome && <p className="text-red-500 text-sm mt-1">❌ {errors.nome?.message as string}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input placeholder="Email" {...register("email")} />
              {errors.email && <p className="text-red-500 text-sm mt-1">❌ {errors.email?.message as string}</p>}
            </div>
            <div>
              <Input placeholder="Telefone (99) 99999-9999" {...register("telefone")} />
              {errors.telefone && <p className="text-red-500 text-sm mt-1">❌ {errors.telefone?.message as string}</p>}
            </div>
          </div>

          <div>
            <Input placeholder="CPF 999.999.999-99" {...register("cpf")} />
            {errors.cpf && <p className="text-red-500 text-sm mt-1">❌ {errors.cpf?.message as string}</p>}
          </div>

          <div>
            <Input placeholder="Cargo desejado" {...register("cargo")} />
          </div>

          <div>
            <Textarea placeholder="Resumo profissional" {...register("resumo")} />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-blue-900 mb-4">💼 Experiências Profissionais</h3>

        <div className="space-y-3">
          {fields.map((field, i) => (
            <div key={field.id} className="border-2 border-blue-200 p-4 rounded-lg bg-blue-50 space-y-3">
              <Input placeholder="Empresa" {...register(`experiencias.${i}.empresa`)} />
              <Input placeholder="Cargo" {...register(`experiencias.${i}.cargo`)} />

              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => remove(i)}
                  className="w-full"
                >
                  🗑️ Remover
                </Button>
              )}
            </div>
          ))}
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={() => append({ empresa: "", cargo: "" })}
          className="w-full mt-4"
        >
          ➕ Adicionar experiência
        </Button>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 text-lg"
      >
        {isSubmitting ? "💾 Salvando..." : "💾 Salvar currículo"}
      </Button>
    </form>
  )
}
