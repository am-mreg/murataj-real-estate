import Head from 'next/head'
import Layout from '../components/Layout'

export default function ContactPage() {
  return (
    <Layout>
      <Head>
        <title>Kontakt — Murataj Real Estate Group</title>
        <meta name="description" content="Na kontaktoni për prona premium dhe shërbime të personalizuara në Shqipëri." />
      </Head>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <h1 className="text-3xl font-serif text-emerald-900">Merrni kontakt me ekipin tonë</h1>
            <p className="text-lg text-navy-900">Jemi gati t'ju ndihmojmë të gjeni pronën ideale, të organizoni një vizitë ose të konsultoheni për investime të sigurt.</p>

            <div className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
              <div>
                <h2 className="font-semibold text-xl">Kontakti</h2>
                <p className="text-sm text-gray-600 mt-1">Email: <a href="mailto:info@muratajrealestate.com" className="underline">info@muratajrealestate.com</a></p>
                <p className="text-sm text-gray-600">Telefon: <a href="tel:+355688006346" className="underline">+355 68 800 6346</a></p>
              </div>

              <div>
                <h3 className="font-semibold">Adresa</h3>
                <p className="text-sm text-gray-600 mt-1">Rruga e Durrësit 123, Tiranë, Shqipëri</p>
              </div>

              <div>
                <a href="https://wa.me/355688006346" target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center justify-center px-5 py-3 rounded-md">Bisedoni në WhatsApp</a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-8 shadow-inner">
            <h2 className="text-2xl font-serif text-emerald-900">Kërkesë pronë</h2>
            <p className="mt-3 text-sm text-navy-900">Na tregoni kriteret tuaja bazë dhe ne do t'ju kontaktojmë brenda 24 orësh.</p>
            <ul className="mt-6 space-y-4 text-sm text-gray-700">
              <li>• Dhoma</li>
              <li>• Lokacion</li>
              <li>• Buxheti</li>
              <li>• Tipi i pronës</li>
            </ul>
          </div>
        </div>
      </main>
    </Layout>
  )
}
