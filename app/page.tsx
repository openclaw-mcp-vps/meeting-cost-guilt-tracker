export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Real-Time Meeting Cost Tracker
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Every meeting has a price tag.{" "}
          <span className="text-[#58a6ff]">Do you know yours?</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          MeetingCost calculates the real dollar cost of your meetings in real-time — based on attendee salaries and duration. Stop burning budget on meetings that could be emails.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200 shadow-lg"
        >
          Start Tracking — $7/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>

        {/* Live demo widget */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-[#8b949e] uppercase tracking-wide">Live Cost Preview</span>
            <span className="flex items-center gap-2 text-xs text-green-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block"></span>
              Meeting in progress
            </span>
          </div>
          <div className="text-5xl font-extrabold text-[#58a6ff] mb-2">$247.80</div>
          <div className="text-sm text-[#8b949e] mb-6">6 attendees · 42 min elapsed · avg $70/hr</div>
          <div className="grid grid-cols-3 gap-4">
            {[{label:"Attendees",val:"6"},{label:"Duration",val:"42:17"},{label:"Cost/min",val:"$5.90"}].map(({label,val})=>(
              <div key={label} className="bg-[#0d1117] rounded-xl p-4 text-center">
                <div className="text-xl font-bold text-white">{val}</div>
                <div className="text-xs text-[#8b949e] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-xl">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$7<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to make meetings accountable</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Real-time cost counter during meetings",
              "Salary & role management for your team",
              "Meeting history & cost analytics dashboard",
              "Calendar integration (Google & Outlook)",
              "Shareable cost reports for stakeholders",
              "Unlimited meetings & attendees"
            ].map(f=>(
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-6 py-3 rounded-xl transition-colors duration-200"
          >
            Get Started — $7/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does MeetingCost calculate the cost?",
              a: "You enter each team member's annual salary or hourly rate. When a meeting starts, we divide their rate by 60 and multiply by the number of minutes elapsed — summed across all attendees."
            },
            {
              q: "Does it integrate with my calendar?",
              a: "Yes. MeetingCost connects with Google Calendar and Outlook to automatically detect scheduled meetings and pull in attendee lists, so you don't have to enter anything manually."
            },
            {
              q: "Is salary data stored securely?",
              a: "All salary data is encrypted at rest and in transit. We never share or sell your data. You can delete your account and all associated data at any time."
            }
          ].map(({q,a})=>(
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} MeetingCost. All rights reserved.
      </footer>
    </main>
  );
}
