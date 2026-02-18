export default function Comparison() {
  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Why Data Leaders Choose RadixHR
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
            See how we compare to traditional staffing agencies and manual
            hiring for data teams.
          </p>
        </div>

        {/* Card */}
        <div className="container mx-auto rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Traditional HR */}
            <div className="bg-zinc-50 p-10 border-b md:border-b-0 md:border-r border-zinc-200">
              <h3 className="text-2xl font-semibold text-zinc-800 mb-8 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                    />
                  </svg>
                </span>
                Traditional Agencies
              </h3>

              <ul className="space-y-6 text-zinc-600">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500">✕</span>
                  <span>
                    Generalist recruiters who don't know SQL from NoSQL
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500">✕</span>
                  <span>
                    Lengthy background checks and manual IP assignment
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500">✕</span>
                  <span>Fragmented tools for billing and compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-red-500">✕</span>
                  <span>Risk of shadow IT and unmanaged access</span>
                </li>
              </ul>
            </div>

            {/* RadixHR */}
            <div className="bg-gradient-to-br from-[#0ea5e9]/10 to-sky-50 p-10">
              <h3 className="text-2xl font-semibold text-[#0ea5e9] mb-8 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0ea5e9] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </span>
                RadixHR
              </h3>

              <ul className="space-y-6 text-zinc-800 font-medium">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-green-600">✓</span>
                  <span>
                    Vetted data talent pool (Scientists, Engineers, Analysts)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-green-600">✓</span>
                  <span>Automated IP protection & data privacy compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-green-600">✓</span>
                  <span>Instant equipment provisioning with MDM</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-green-600">✓</span>
                  <span>Direct integrations with your data stack</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
