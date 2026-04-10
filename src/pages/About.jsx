import { Mail, MapPin, Calendar } from "lucide-react";

const stats = [
  { value: "50+", label: "Articles" },
  { value: "12", label: "Contributors" },
  { value: "10K", label: "Readers" },
  { value: "2024", label: "Since" },
];

const contributors = [
  {
    name: "Dan Abramov",
    role: "React Core",
    initial: "D",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Sophie Alpert",
    role: "Engineering",
    initial: "S",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Sebastian M",
    role: "Architecture",
    initial: "S",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Andrew Clark",
    role: "Core Team",
    initial: "A",
    color: "from-green-400 to-emerald-500",
  },
];

export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 md:space-y-8">
        
      {/* Header */}
      <div className="flex items-center gap-4 md:gap-5">
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-purple-500/20 text-3xl md:text-4xl font-black text-white shrink-0">
          R
        </div>
        <div>
          <h1 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight">
            ReactHub
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Advanced React Learning Platform
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className="bg-[#161b27] border border-white/8 rounded-2xl p-4 md:p-5 text-center"
          >
            <p className="text-white text-xl md:text-2xl font-bold">{value}</p>
            <p className="text-gray-500 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* About text */}
      <section>
        <h2 className="text-white font-bold text-lg md:text-xl mb-3 md:mb-4">
          About
        </h2>
        <div className="space-y-3 text-gray-400 text-sm leading-relaxed">
          <p>
            ReactHub is a curated platform for learning advanced React concepts.
            We collaborate with React core team members and industry experts to
            bring you in-depth tutorials, real-world patterns, and insider
            knowledge about the React ecosystem.
          </p>
          <p>
            Whether you're mastering hooks, exploring concurrent features, or
            building production applications, our content is designed to
            accelerate your journey from intermediate to expert React developer.
          </p>
        </div>
      </section>

      {/* Contributors */}
      <section>
        <h2 className="text-white font-bold text-lg md:text-xl mb-3 md:mb-4">
          Contributors
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {contributors.map((c) => (
            <div
              key={c.name}
              className="bg-[#161b27] border border-white/8 rounded-2xl p-4 md:p-5 flex flex-col items-center text-center hover:border-white/15 transition-all cursor-pointer"
            >
              <div
                className={`w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white font-bold text-lg mb-3 shadow-lg`}
              >
                {c.initial}
              </div>
              <p className="text-white font-semibold text-xs md:text-sm">
                {c.name}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">{c.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Get in Touch */}
      <section className="bg-gradient-to-br from-indigo-900/40 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-5 md:p-6">
        <h2 className="text-white font-bold text-lg md:text-xl mb-4 md:mb-5">
          Get in Touch
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-indigo-400 shrink-0" />
            <span className="text-xs md:text-sm">hello@reacthub.dev</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-indigo-400 shrink-0" />
            <span className="text-xs md:text-sm">San Francisco, CA</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-indigo-400 shrink-0" />
            <span className="text-xs md:text-sm">Mon-Fri, 9am-6pm PST</span>
          </div>
        </div>
      </section>
    </div>
  );
}
