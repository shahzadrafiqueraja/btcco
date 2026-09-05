export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div dir="rtl" className="rtl text-right">
      {children}
    </div>
  );
}
