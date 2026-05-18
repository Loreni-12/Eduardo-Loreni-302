"use client"

import { useEffect, useState } from "react"
import { getCurriculos } from "@/lib/storage"

export const useCurriculos = () => {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    setData(getCurriculos())
  }, [])

  return { data }
}