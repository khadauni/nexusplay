import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#070710]">
      <AdminSidebar />
      <div className="ml-64">
        <AdminTopbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
