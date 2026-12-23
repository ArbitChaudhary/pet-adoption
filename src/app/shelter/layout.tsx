import { ShelterSidebar } from "./_components/sidebar";

export default function ShelterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background">
      <ShelterSidebar />
      <div className="pl-64 flex flex-col min-h-screen">
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
