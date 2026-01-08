import { PlatformAdminSidebar } from '@/components/platform-admin/sidebar'
import { PlatformAdminHeader } from '@/components/platform-admin/header'

export default function PlatformAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-slate-50">
      <PlatformAdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <PlatformAdminHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}