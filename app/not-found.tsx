import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-xl border border-line bg-card p-6">
      <h1 className="text-2xl font-bold">الصفحة غير موجودة</h1>
      <p className="mt-2 text-sm leading-7">هذا المسار ليس ضمن تصور راعي.</p>
      <Link href="/" className="mt-4 inline-flex min-h-11 items-center font-bold text-clay">العودة للرئيسية</Link>
    </div>
  );
}
