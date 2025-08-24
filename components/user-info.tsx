"use client"

import { useAuth } from "@/lib/auth-context"
import { User } from "lucide-react"

export default function UserInfo() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div className="flex items-center space-x-2 text-sm text-gray-600">
      <User className="h-4 w-4" />
      <span>{user.firstName} {user.lastName}</span>
    </div>
  )
} 