/**
 * Layout untuk halaman publik (landing, about, dll).
 * Route group (marketing) tidak mengubah URL.
 */
export default function MarketingLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header/nav bisa ditambah di sini */}
      <main className="flex-1">{children}</main>
      {/* Footer bisa ditambah di sini */}
    </div>
  );
}
