import { Toaster } from 'sonner';

export const metadata = {
  title: 'Admin | NexusPlay',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Toaster
        theme="dark"
        position="top-right"
        toastOptions={{
          style: {
            background: '#12121f',
            border: '1px solid rgba(255,255,255,0.06)',
            color: '#f8fafc',
          },
        }}
      />
    </>
  );
}
