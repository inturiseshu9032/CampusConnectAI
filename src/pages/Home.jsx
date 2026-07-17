import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  const features = [
    {
      title: "📚 Notes Sharing",
      desc: "Upload, download, and organize semester-wise notes from seniors and classmates.",
    },
    {
      title: "🤖 AI Assistant",
      desc: "Instantly solve coding doubts, summarize notes, and get study help using AI.",
    },
    {
      title: "📅 Attendance Tracker",
      desc: "Track your attendance percentage and receive alerts before it falls below the required limit.",
    },
    {
      title: "💼 Internship Portal",
      desc: "Discover internships, placement opportunities, hackathons, and career guidance.",
    },
    {
      title: "👥 Study Groups",
      desc: "Create or join subject-wise study groups to collaborate with classmates.",
    },
    {
      title: "📊 Student Dashboard",
      desc: "Access all your academic progress, notes, attendance, and announcements in one place.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <Hero />

      {/* About */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-8">
          Welcome to CampusConnect
        </h2>

        <p className="text-center text-gray-300 text-lg leading-8 max-w-4xl mx-auto">
          CampusConnect is an all-in-one student platform designed to simplify
          college life. From sharing notes and tracking attendance to AI-powered
          learning assistance, internships, and collaborative study groups,
          everything is available in one place.
        </p>
      </section>

      {/* Features */}
      <section
  id="features"
  className="px-10 py-20 bg-slate-900"
>

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-800 rounded-xl p-6 hover:scale-105 transition duration-300 shadow-lg"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-300">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Why Choose */}
      <section className="max-w-6xl mx-auto px-8 py-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose CampusConnect?
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              🎯 One Platform
            </h3>

            <p className="text-gray-300">
              No need to switch between multiple applications.
              Manage academics, placements, and communication from one dashboard.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              ⚡ AI Powered
            </h3>

            <p className="text-gray-300">
              Get instant answers, summaries, coding help, and personalized
              recommendations using AI.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              🔒 Secure
            </h3>

            <p className="text-gray-300">
              User authentication with secure cloud storage ensures your data
              remains protected.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              🚀 Placement Ready
            </h3>

            <p className="text-gray-300">
              Internship updates, company drives, aptitude preparation,
              interview resources, and resume guidance.
            </p>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="bg-blue-600 py-24">

  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

    <div>
      <h2 className="text-5xl font-bold">5K+</h2>
      <p className="mt-3">Students</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">1200+</h2>
      <p className="mt-3">Notes Shared</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">350+</h2>
      <p className="mt-3">Internships</p>
    </div>

    <div>
      <h2 className="text-5xl font-bold">24×7</h2>
      <p className="mt-3">AI Assistant</p>
    </div>

  </div>
  <div className="grid md:grid-cols-3 gap-8">
  {features.map((feature) => (
    <FeatureCard
      key={feature.title}
      title={feature.title}
      desc={feature.desc}
    />
  ))}
</div>

</section>


      {/* CTA */}
      <section className="py-24 text-center">

        <h2 className="text-5xl font-bold mb-6">
          Ready to Transform Your College Experience?
        </h2>

        <p className="text-gray-300 text-lg mb-10">
          Join thousands of students already using CampusConnect.
        </p>

        <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg text-lg font-semibold transition">
          Get Started
        </button>

      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-10">

  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">

    <div>
      <h2 className="text-2xl font-bold text-white">
        CampusConnect AI
      </h2>

      <p className="mt-2">
        Empowering Students with AI.
      </p>
    </div>

    <div className="mt-6 md:mt-0">
      © 2026 CampusConnect AI. All rights reserved.
    </div>

  </div>

</footer>

    </div>
  );
}