export const metadata = {
  title: 'About — ECOMMERCE',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-12 flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Бидний тухай</h1>
        <p className="text-sm text-gray-500 mt-2">
          Энгийн e-commerce demo сайт — Lab 11 даалгаврын хүрээнд Next.js App
          Router-ийн боломжуудыг харуулж байна.
        </p>
      </div>

      <div className="grid gap-2 text-sm">
        <Row label="Framework" value="Next.js 16 (App Router)" />
        <Row label="Routing" value="File-based — /, /about, /products, /products/[id]" />
        <Row label="Styling" value="Tailwind CSS" />
        <Row label="Images" value="next/image with public/images/" />
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  )
}
