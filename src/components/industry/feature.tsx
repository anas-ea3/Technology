export default function Feature() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl pl-[1.8rem]">
        <div className="mb-20 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            HR tech made for tech businesses
          </h2>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 gap-16 text-center md:grid-cols-3">
          {/* Feature 1 */}
          <div className="mx-auto max-w-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
              {/* icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M18 9d-6-6-6 6h12zM9 21V9"
                />
              </svg>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              Attract, grow, and retain your talent
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Build an excellent employee experience at every key moment, from
              recruiting to development.
            </p>
          </div>

          {/* Feature 2 */}
          <div>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              Automate HR tasks to drive productivity
            </h3>

            <p className="mt-4 text-gray-600">
              Time-saving automations mean your to-do list gets done efficiently
              while you focus on your people.
            </p>
          </div>

          {/* Feature 3 */}
          <div>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 3v18m4-14v14m4-10v10"
                />
              </svg>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              Transform data into decisions
            </h3>

            <p className="mt-4 text-gray-600">
              Turn data into strategic insights with reporting. Anticipate
              trends and shape decision-making.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
