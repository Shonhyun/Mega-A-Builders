"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import type { InventoryItem } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function InventoryDetailPage() {
  const { inventory, updateInventory } = useData()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const item = inventory.find((i) => i.id === id)
  const [formData, setFormData] = useState<InventoryItem | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (item) {
      setFormData(item)
    }
  }, [item])

  const handleChange = (field: keyof InventoryItem, value: string | number) => {
    if (!formData) return
    setFormData({ ...formData, [field]: value })
  }

  const handleSave = async () => {
    if (!formData) return
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    updateInventory(formData.id, formData)
    setIsSaving(false)
    router.push("/admin/inventory")
  }

  if (!formData) {
    return <div className="text-center py-8">Item not found</div>
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/inventory">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title={formData.itemName} description="Edit inventory item" />
      </div>

      <Card className="border-border bg-card max-w-2xl">
        <CardHeader>
          <CardTitle>Item Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">Item Name</label>
            <Input
              value={formData.itemName}
              onChange={(e) => handleChange("itemName", e.target.value)}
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
                placeholder="e.g., Steel Bar"
                className="bg-background border-border"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Quantity</label>
              <Input
                type="number"
                value={formData.totalQuantity}
                onChange={(e) => handleChange("totalQuantity", Number(e.target.value))}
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
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              rows={3}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Changes"}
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
