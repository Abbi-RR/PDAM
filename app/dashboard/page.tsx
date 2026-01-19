export default function DashboardPDAM() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">PDAM Dashboard</h1>
        <div className="rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow">
          Customer
        </div>
      </header>

      {/* Summary Cards */}
      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow transition hover:shadow-lg">
          <p className="text-sm text-slate-500">Tagihan Bulan Ini</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-600">Rp 125.000</h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow transition hover:shadow-lg">
          <p className="text-sm text-slate-500">Pemakaian Air</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-700">23 m³</h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow transition hover:shadow-lg">
          <p className="text-sm text-slate-500">Status Pembayaran</p>
          <h2 className="mt-2 text-xl font-semibold text-green-600">
            Belum Dibayar
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <section className="grid gap-6 md:grid-cols-2">
        {/* Payment Card */}
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">
            Pembayaran
          </h3>
          <p className="mb-6 text-sm text-slate-500">
            Segera lakukan pembayaran untuk menghindari denda.
          </p>
          <button className="w-full rounded-lg bg-blue-500 p-3 font-semibold text-white transition hover:bg-blue-600 hover:shadow-lg">
            Bayar Sekarang
          </button>
        </div>

        {/* History Card */}
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">
            Riwayat Tagihan
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between text-slate-600">
              <span>Maret 2025</span>
              <span>Rp 118.000</span>
            </li>
            <li className="flex justify-between text-slate-600">
              <span>Februari 2025</span>
              <span>Rp 110.000</span>
            </li>
            <li className="flex justify-between text-slate-600">
              <span>Januari 2025</span>
              <span>Rp 105.000</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
