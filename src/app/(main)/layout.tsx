import { Navbar } from "@/components/primary/navbar/navbar";
import { Footer } from "@/components/primary/footer";
import { AuthProvider } from "@/contexts/auth-context";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <Navbar />
      <main className="w-full mx-auto min-h-screen">{children}</main>
      <Footer />
    </AuthProvider>
  );
}
