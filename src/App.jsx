import React from "react";

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-700 to-indigo-600 flex items-center justify-center text-white font-bold">F</div>
            <div>
              <div className="font-semibold">Foreleads</div>
              <div className="text-xs text-gray-500">Leadership Consulting LLC</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-indigo-600" href="#about">About</a>
            <a className="hover:text-indigo-600" href="#services">Services</a>
            <a className="hover:text-indigo-600" href="#programs">Programs</a>
            <a className="hover:text-indigo-600" href="/blog">Blog</a>
            <a className="hover:text-indigo-600" href="#contact">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#contact" className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm shadow">Schedule a Consultation</a>
          </div>

          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="relative pt-16 pb-12">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Empowering Leaders. Transforming Organizations. Driving Results.</h1>
              <p className="mt-4 text-gray-600 max-w-xl">Foreleads Leadership Consulting helps technology and government leaders achieve operational excellence and organizational transformation through evidence-based leadership strategies informed by 25+ years of federal and IT leadership experience.</p>

              <div className="mt-6 flex gap-3">
                <a href="#contact" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-md shadow">Schedule a Consultation</a>
                <a href="#services" className="inline-block px-5 py-3 border rounded-md text-indigo-600">Explore Services</a>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard title="Years Experience" value="25+" />
                <StatCard title="Government" value="White House, LOC, USMS" />
                <StatCard title="Focus Areas" value="IT, Gov't, Change" />
              </div>
            </div>

            <div className="order-first md:order-last flex justify-center">
              <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg border">
                <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=60" alt="Leadership" className="w-full h-64 object-cover" />
                <div className="p-4 bg-white">
                  <div className="font-semibold">Dr. Anthony Foreman</div>
                  <div className="text-sm text-gray-500">Founder & Principal Consultant</div>
                  <p className="mt-2 text-gray-600 text-sm">Doctorate in Organizational Leadership • Federal IT & Executive Leadership • Organizational Transformation</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="pt-8 pb-12 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
            <h2 className="text-2xl font-bold">About Foreleads</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 text-gray-700">
                <p className="mb-4">Foreleads Leadership Consulting LLC was founded to equip leaders with practical, research-backed frameworks that produce measurable performance improvements. With extensive leadership experience across the federal government and enterprise IT, Foreleads specializes in bridging technical strategy and human-centered leadership.</p>

                <h3 className="font-semibold mt-4">Philosophy</h3>
                <p className="text-gray-600 mt-2">Leadership is not about position—it's about purpose, people, and progress. Foreleads combines systems thinking, change management, and leadership coaching to deliver sustainable results.</p>

                <h3 className="font-semibold mt-4">Core Values</h3>
                <ul className="list-disc list-inside text-gray-600 mt-2">
                  <li>Integrity</li>
                  <li>Excellence</li>
                  <li>Responsibility</li>
                  <li>Service</li>
                  <li>Growth</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h4 className="font-semibold">Fast Facts</h4>
                <dl className="mt-4 text-sm text-gray-600 space-y-3">
                  <div>
                    <dt className="font-medium">Founder</dt>
                    <dd>Dr. Anthony Foreman</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Specialties</dt>
                    <dd>IT Leadership • Gov't Leadership • Change Management</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Based</dt>
                    <dd>Virginia Beach, VA</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="pt-12 pb-12">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
            <h2 className="text-2xl font-bold">Services</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">Tailored services designed to develop leaders, strengthen teams, and guide organizations through complex transformation.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <ServiceCard
                title="IT Leadership Consulting"
                bullets={[
                  "Executive coaching for CIOs/CTOs",
                  "Digital transformation leadership",
                  "Technical team alignment and communication",
                ]}
              />

              <ServiceCard
                title="Government Leadership Development"
                bullets={[
                  "Custom programs for federal/state agencies",
                  "Executive coaching and cohort academies",
                  "Workshops for accountability and collaboration",
                ]}
              />

              <ServiceCard
                title="Organizational Transformation"
                bullets={[
                  "Organizational readiness assessments",
                  "Change leadership strategy",
                  "Stakeholder engagement planning",
                ]}
              />
            </div>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="px-5 py-3 bg-indigo-600 text-white rounded-md">Request a Custom Proposal</a>
              <a href="#programs" className="px-5 py-3 border rounded-md">View Programs & Workshops</a>
            </div>
          </div>
        </section>

        <section id="programs" className="pt-12 pb-12 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
            <h2 className="text-2xl font-bold">Programs & Workshops</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">Short cohort-based programs and interactive workshops designed to accelerate leadership capability.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <ProgramCard
                title={"Leading Through Transformation™"}
                subtitle={"6-week cohort"}
                desc={"Develop practical change leadership skills to lead digital and organizational transformation."}
              />

              <ProgramCard
                title={"The IT Leadership Edge"}
                subtitle={"4-week intensive"}
                desc={"Strengthen technical leaders' ability to influence, communicate, and deliver strategic outcomes."}
              />

              <ProgramCard
                title={"Government Executive Leadership Academy"}
                subtitle={"Custom cohort"}
                desc={"Tailored executive development programs for public sector leaders and managers."}
              />
            </div>

            <div className="mt-8">
              <h4 className="font-semibold">Upcoming Events</h4>
              <p className="text-sm text-gray-600 mt-2">No public events scheduled. Contact us to schedule a private cohort for your organization.</p>
            </div>
          </div>
        </section>

        <section id="resources" className="pt-12 pb-12">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
            <h2 className="text-2xl font-bold">Resources</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">Free leadership insights, whitepapers, and videos to support leaders at every stage.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <ResourceCard title="Whitepaper: Leading IT Teams in Transition" excerpt="Research-backed guidance for leading technical teams during transformation." />
              <ResourceCard title="Article: The Human Side of Digital Transformation" excerpt="Why people strategy matters more than technology alone." />
              <ResourceCard title="Newsletter: The Leadership Edge Digest" excerpt="Monthly leadership insights and tools. Sign up below." />
            </div>

            <div className="mt-6 max-w-md">
              <NewsletterSignup />
            </div>
          </div>
        </section>

        <section id="contact" className="pt-12 pb-20 bg-indigo-50">
          <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold">Let’s Build Stronger Leaders Together</h2>
              <p className="mt-2 text-gray-700">Contact Foreleads to schedule a discovery call, request a proposal, or discuss a custom program for your organization.</p>

              <div className="mt-6 space-y-4 text-sm text-gray-700">
                <div>
                  <div className="font-medium">Email</div>
                  <div>foretechleaders@gmail.com</div>
                </div>
                <div>
                  <div className="font-medium">LinkedIn</div>
                  <div><a href="#" className="text-indigo-600">Dr. Anthony Foreman</a></div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">© {new Date().getFullYear()} Foreleads Leadership Consulting LLC</div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#contact" className="text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Subcomponents */

function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="p-2 rounded-md border">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg p-4">
          <nav className="flex flex-col gap-2">
            <a href="#about" className="py-2">About</a>
            <a href="#services" className="py-2">Services</a>
            <a href="#programs" className="py-2">Programs</a>
            <a href="#resources" className="py-2">Resources</a>
            <a href="#contact" className="py-2">Contact</a>
          </nav>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-3 rounded-lg border shadow-sm">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function ServiceCard({ title, bullets = [] }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 text-sm text-gray-600 list-disc list-inside space-y-2">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      <div className="mt-4">
        <a href="#contact" className="text-indigo-600 text-sm">Request a Proposal →</a>
      </div>
    </div>
  );
}

function ProgramCard({ title, subtitle, desc }) {
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm">
      <div className="flex items-baseline justify-between">
        <h4 className="font-semibold">{title}</h4>
        <span className="text-xs text-gray-500">{subtitle}</span>
      </div>
      <p className="mt-3 text-sm text-gray-600">{desc}</p>
      <div className="mt-4">
        <a href="#contact" className="text-indigo-600 text-sm">Enroll / Request Group →</a>
      </div>
    </div>
  );
}

function ResourceCard({ title, excerpt }) {
  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm">
      <div className="font-semibold">{title}</div>
      <p className="text-sm text-gray-600 mt-2">{excerpt}</p>
      <div className="mt-3">
        <a href="#" className="text-indigo-600 text-sm">Download →</a>
      </div>
    </div>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = React.useState("");
  function submit(e) {
    e.preventDefault();
    alert(`Thanks — ${email} has been added to the Leadership Edge Digest (demo).`);
    setEmail("");
  }
  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-xl border shadow-sm">
      <div className="text-sm font-medium">Sign up for The Leadership Edge Digest</div>
      <div className="mt-3 flex gap-2">
        <input type="email" required placeholder="you@organization.com" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 px-3 py-2 border rounded-md focus:outline-none" />
        <button className="px-4 py-2 rounded-md bg-indigo-600 text-white">Subscribe</button>
      </div>
      <div className="text-xs text-gray-500 mt-2">We respect your privacy. Unsubscribe anytime.</div>
    </form>
  );
}

function ContactForm() {
  const [form, setForm] = React.useState({ name: "", org: "", email: "", message: "" });
  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function submit(e) {
    e.preventDefault();
    // Note: Netlify will capture form submissions if deployed and the form has data-netlify="true" and a static form-name input present in the built HTML.
    alert(`Thanks ${form.name || ""}! Your message has been received (demo).`);
    setForm({ name: "", org: "", email: "", message: "" });
  }

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="bg-white p-6 rounded-xl border shadow-sm">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>Don’t fill this out if you're human: <input name="bot-field" /></label>
      </p>

      <label className="block text-sm">
        <div className="text-xs text-gray-600">Name</div>
        <input name="name" value={form.name} onChange={update} className="w-full mt-1 px-3 py-2 border rounded-md" required />
      </label>

      <label className="block text-sm mt-3">
        <div className="text-xs text-gray-600">Organization</div>
        <input name="org" value={form.org} onChange={update} className="w-full mt-1 px-3 py-2 border rounded-md" />
      </label>

      <label className="block text-sm mt-3">
        <div className="text-xs text-gray-600">Email</div>
        <input name="email" type="email" value={form.email} onChange={update} className="w-full mt-1 px-3 py-2 border rounded-md" required />
      </label>

      <label className="block text-sm mt-3">
        <div className="text-xs text-gray-600">Message</div>
        <textarea name="message" value={form.message} onChange={update} rows={4} className="w-full mt-1 px-3 py-2 border rounded-md" required />
      </label>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-gray-500">We typically respond within 2 business days.</div>
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Send Message</button>
      </div>
    </form>
  );
}
