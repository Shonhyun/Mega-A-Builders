"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { InventoryItem } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewInventoryPage() {
  const { addInventory, inventory } = useData()
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<InventoryItem>({
    id: "",
    itemName: "",
    category: "material",
    type: "",
    totalQuantity: 0,
    unit: "pcs",
    status: "available",
    notes: "",
  })

  const handleChange = (field: keyof InventoryItem, value: string | number) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async () => {
    if (!formData.itemName) {
      alert("Please fill in required fields")
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))

    const newId = String(Math.max(...inventory.map((i) => Number.parseInt(i.id) || 0)) + 1)
    addInventory({ ...formData, id: newId })
    setIsSaving(false)
    router.push("/admin/inventory")
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/inventory">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title="Add Inventory" description="Create a new inventory item" />
      </div>

      <Card className="border-border bg-card max-w-2xl">
        <CardHeader>
          <CardTitle>Item Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">
              Item Name <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.itemName}
              onChange={(e) => handleChange("itemName", e.target.value)}
              placeholder="e.g., Portland Cement"
              className="bg-background border-border"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              >
                <option value="material">Material</option>
                <option value="tool">Tool</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Type</label>
              <Input
                value={formData.type}
                onChange={(e) => handleChange("type", e.target.value)}
                placeholder="e.g., Cement"
                className="bg-background border-border"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                Quantity <span className="text-red-500">*</span>
              </label>
              <Input
                type="number"
                value={formData.totalQuantity || ""}
                onChange={(e) => handleChange("totalQuantity", Number(e.target.value))}
                placeholder="0"
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Unit</label>
              <select
                value={formData.unit}
                onChange={(e) => handleChange("unit", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              >
                <option value="pcs">Pieces</option>
                <option value="bags">Bags</option>
                <option value="meters">Meters</option>
                <option value="liters">Liters</option>
                <option value="tons">Tons</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
            >
              <option value="available">Available</option>
              <option value="in_use">In Use</option>
              <option value="low_stock">Low Stock</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Add any additional notes..."
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              rows={3}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Creating..." : "Create Item"}
            </Button>
            <Link href="/admin/inventory">
              <Button variant="outline" className="bg-transparent">
                Cancel
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
