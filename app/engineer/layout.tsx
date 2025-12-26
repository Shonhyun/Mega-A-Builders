"use client"

import type React from "react"

import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"

export default function EngineerLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <Sidebar />
        <main className="md:ml-64 pt-20 md:pt-6 px-4 sm:px-5 md:px-6 lg:px-8 pb-8 sm:pb-12 max-w-[1920px] mx-auto">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  )
}
