'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  School, 
  Users, 
  BarChart3,
  Settings,
  Shield
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/platform-admin', icon: LayoutDashboard },
  { name: 'Schools', href: '/platform-admin/schools', icon: School },
  { name: 'Users', href: '/platform-admin/users', icon: Users },
  { name: 'Analytics', href: '/platform-admin/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/platform-admin/settings', icon: Settings },
]

export function PlatformAdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 bg-white border-r border-slate-200 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <Link href="/platform-admin" className="flex items-center">
            <Shield className="h-8 w-8 text-primary" />
            <span className="ml-2 text-xl font-bold font-heading text-slate-900">
              Platform Admin
            </span>
          </Link>
        </div>
        <div className="mt-8 flex-grow flex flex-col">
          <nav className="flex-1 px-2 pb-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  )}
                >
                  <item.icon
                    className={cn(
                      'mr-3 flex-shrink-0 h-5 w-5',
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-500'
                    )}
                  />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}