export default function ComparisonSection() {
  return (
    <section className="w-full bg-[#f4effa] py-24 px-6">
      <div className="mx-auto max-w-5Sxl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900">
            AI Employee vs. Chatbot
            <br />
            What's the difference?
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the difference between traditional chatbots and AI
            Employees.
          </p>
        </div>

        {/* Card */}
        <div className="container m-27 rounded-3xl bg-white shadow-xl p-10">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Traditional Chatbot */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-8">
                Traditional Chatbot
              </h3>

              <ul className="space-y-6 text-gray-600">
                <li>• Scripted, limited responses</li>
                <li>• Answers FAQs, basic routing</li>
                <li>• Limited by scripts</li>
                <li>• Static, manual updates required</li>
                <li>• Usually standalone system</li>
                <li>• Can’t scale beyond simple Q&A</li>
                <li>• Hard to measure ROI</li>
              </ul>
            </div>

            {/* AI Employee */}
            <div className="rounded-2xl bg-gradient-to-b from-purple-100 to-purple-50 p-8 border border-purple-200">
              <h3 className="text-2xl font-semibold text-purple-700 mb-8">
                AI Employee
              </h3>

              <ul className="space-y-6 text-gray-700">
                <li>⭐ Human-like, conversational</li>
                <li>⭐ Qualifies leads & books meetings</li>
                <li>⭐ 24/7 availability</li>
                <li>⭐ Learns and improves continuously</li>
                <li>⭐ Integrates with CRM systems</li>
                <li>⭐ Scales without extra headcount</li>
                <li>⭐ Drives measurable revenue growth</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
