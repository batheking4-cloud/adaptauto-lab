'use client'
import { createContext } from 'react'
import type { HomeData } from '@/components/v1/Home'
export const Donnees = createContext<HomeData | null>(null)
