import {
  ArrowRight,
  FileText,
  Users,
  Tag,
  Star,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import blogs from "../data/reactBlogs.json";
import ArticleCard from "../components/ArticleCard";
import CodePreview from "../components/CodePreview";
import TopicPill from "../components/TopicPill";
import { getIcon } from "../utils/icons";

const featured = blogs.filter((b) => b.difficulty === "Advanced").slice(0, 2);
const recent = blogs.slice(0, 3);

const codeSpotlight = `// React 19: Automatic Memoization
function ExpensiveComponent({ data }) {
  // No useMemo needed!
  // Compiler handles optimization
  const processed = heavyComputation(data);

  return <View data={processed} />;
}`;

function ZapIcon({ size, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
      {/* Hero Banner */}
      <div className="relative rounded-2xl bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-[#161b27] border border-indigo-500/20 p-5 md:p-7 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.15),transparent_60%)]" />
        <div className="relative">
          <p className="text-yellow-400 text-xs font-semibold flex items-center gap-2 mb-3">
            <ZapIcon size={12} className="text-yellow-400" /> New: React 19
            Compiler
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight">
            Master Modern React
          </h2>
          <p className="text-gray-400 text-sm mb-5 max-w-lg leading-relaxed">
            Deep dives into React internals, hooks, patterns, and the ecosystem.
            Written by core team members and industry experts.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/articles"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors"
            >
              Explore Articles <ArrowRight size={14} />
            </Link>
            <Link
              to="/playground"
              className="flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/10 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors"
            >
              Try Playground
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {[
          { icon: FileText, value: "50+", label: "Articles" },
          { icon: Users, value: "12", label: "Authors" },
          { icon: Tag, value: "8", label: "Topics" },
        ].map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="bg-[#161b27] border border-white/8 rounded-2xl p-3 md:p-5 flex flex-col items-center gap-1 md:gap-2"
          >
            <Icon size={18} className="text-indigo-400" />
            <p className="text-xl md:text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Featured Deep Dives */}
      <section>
        <h3 className="text-white font-bold text-sm md:text-base mb-3 md:mb-4 flex items-center gap-2">
          <Star size={15} className="text-yellow-400" /> Featured Deep Dives
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} large />
          ))}
        </div>
      </section>

      {/* Recently Published + Code Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <section>
          <h3 className="text-white font-bold text-sm md:text-base mb-3 md:mb-4 flex items-center gap-2">
            <TrendingUp size={15} className="text-green-400" /> Recently
            Published
          </h3>
          <div className="space-y-3">
            {recent.map((article) => {
              const Icon = getIcon(article.icon);
              return (
                <div
                  key={article.id}
                  className="bg-[#161b27] border border-white/8 rounded-xl p-3 md:p-3.5 flex items-center gap-3 cursor-pointer hover:border-white/15 transition-all"
                >
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-br ${article.color} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={14} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {article.title}
                    </p>
                    <p className="text-gray-500 text-xs truncate">
                      {article.author}
                    </p>
                    <div className="flex gap-1.5 mt-1 flex-wrap">
                      {article.tags.slice(0, 2).map((tag) => (
                        <TopicPill key={tag} label={tag} small />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="text-white font-bold text-sm md:text-base mb-3 md:mb-4">
            Code Spotlight
          </h3>
          <CodePreview code={codeSpotlight} title="jsx" />
        </section>
      </div>
    </div>
  );
}
