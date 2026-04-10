import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import blogs from "../data/reactBlogs.json";
import { getIcon } from "../utils/Icons";
import TopicPill from "../components/TopicPill";

// Card background colors matched per article color
const cardBgMap = {
  "from-purple-500 to-indigo-600":
    "bg-[#1e1a3a] border-[#3d3470] hover:border-purple-500/60",
  "from-emerald-400 to-teal-500":
    "bg-[#0e2926] border-[#1a4a42] hover:border-teal-500/60",
  "from-blue-400 to-cyan-500":
    "bg-[#0f1e30] border-[#1a3a5c] hover:border-blue-500/60",
  "from-orange-400 to-red-500":
    "bg-[#2a1510] border-[#5c2a1a] hover:border-orange-500/60",
  "from-pink-400 to-rose-500":
    "bg-[#2a1220] border-[#5c1a3a] hover:border-pink-500/60",
  "from-violet-500 to-purple-600":
    "bg-[#1e1a3a] border-[#3d3470] hover:border-violet-500/60",
  "from-yellow-400 to-amber-500":
    "bg-[#251c08] border-[#5c4a10] hover:border-yellow-500/60",
  "from-cyan-400 to-blue-500":
    "bg-[#0f1e30] border-[#1a3a5c] hover:border-cyan-500/60",
};

/** Large featured card — full description + author row */
function LargeCard({ article }) {
  const Icon = getIcon(article.icon);
  const bg = cardBgMap[article.color] || "bg-[#161b27] border-white/10";

  return (
    <Link
      to={`/articles/${article.id}`}
      className={`${bg} border rounded-2xl p-5 flex flex-col h-full cursor-pointer transition-all group`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shadow-lg`}
        >
          <Icon size={18} className="text-white" />
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white/8 border border-white/10 text-gray-300">
          {article.difficulty}
        </span>
      </div>

      <h3 className="text-white font-bold text-lg leading-snug mb-2">
        {article.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">
        {article.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white">
            {article.author[0]}
          </div>
          <div>
            <p className="text-xs text-white font-medium leading-none">
              {article.author}
            </p>
            <p className="text-xs text-gray-500 leading-none mt-0.5">
              {article.role}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <span className="flex items-center gap-1 text-xs">
            <Clock size={11} /> {article.readTime}
          </span>
          <ArrowUpRight
            size={14}
            className="group-hover:text-white transition-colors"
          />
        </div>
      </div>
    </Link>
  );
}

/** Small compact card — icon + title + author + tags */
function SmallCard({ article }) {
  const Icon = getIcon(article.icon);

  return (
    <Link
      to={`/articles/${article.id}`}
      className="bg-[#161b27] border border-white/8 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:border-white/20 transition-all group"
    >
      <div
        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shrink-0 shadow-md`}
      >
        <Icon size={15} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold truncate group-hover:text-indigo-300 transition-colors">
          {article.title}
        </p>
        <p className="text-gray-500 text-xs truncate mb-1.5">
          {article.author}
        </p>
        <div className="flex gap-1.5 flex-wrap">
          {article.tags.slice(0, 2).map((tag) => (
            <TopicPill key={tag} label={tag} small />
          ))}
        </div>
      </div>
    </Link>
  );
}

export default function Articles() {
  const [search, setSearch] = useState("");

  const filtered = blogs.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q)) ||
      b.category.toLowerCase().includes(q)
    );
  });

  const renderBento = () => {
    if (filtered.length === 0) return null;
    const a = filtered;

    return (
      <div className="grid grid-cols-3 gap-4" style={{ gridAutoRows: "auto" }}>
        {/* Col 1, rows 1-2: Large card */}
        {a[0] && (
          <div className="row-span-2 col-start-1">
            <LargeCard article={a[0]} />
          </div>
        )}

        {/* Col 2, row 1: small */}
        {a[3] && (
          <div className="col-start-2 row-start-1">
            <SmallCard article={a[3]} />
          </div>
        )}

        {/* Col 3, row 1: small */}
        {a[6] && (
          <div className="col-start-3 row-start-1">
            <SmallCard article={a[6]} />
          </div>
        )}

        {/* Col 2, rows 2-3: Large card */}
        {a[4] && (
          <div className="col-start-2 row-span-2 row-start-2">
            <LargeCard article={a[4]} />
          </div>
        )}

        {/* Col 3, row 2: small */}
        {a[7] && (
          <div className="col-start-3 row-start-2">
            <SmallCard article={a[7]} />
          </div>
        )}

        {/* Col 1, row 3: small */}
        {a[1] && (
          <div className="col-start-1 row-start-3">
            <SmallCard article={a[1]} />
          </div>
        )}

        {/* Col 3, row 3: small (empty if not enough) */}
        {a[5] && (
          <div className="col-start-3 row-start-3">
            <SmallCard article={a[5]} />
          </div>
        )}

        {/* Col 1, row 4: small */}
        {a[2] && (
          <div className="col-start-1 row-start-4">
            <SmallCard article={a[2]} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-white text-2xl md:text-3xl font-extrabold mb-5 md:mb-6">
        All Articles
      </h1>

      {/* Search + Filters */}
      <div className="flex gap-2 md:gap-3 mb-3 md:mb-4">
        <div className="flex-1 flex items-center gap-2 bg-[#161b27] border border-white/10 rounded-xl px-3 md:px-4 py-2.5 md:py-3">
          <Search size={15} className="text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, authors, or tags..."
            className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-xs md:text-sm"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-gray-500 hover:text-gray-300"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <button className="flex items-center gap-2 bg-[#161b27] border border-white/10 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all whitespace-nowrap">
          <SlidersHorizontal size={14} />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      <p className="text-gray-500 text-xs md:text-sm mb-4 md:mb-6">
        Showing{" "}
        <span className="text-white font-semibold">{filtered.length}</span> of{" "}
        {blogs.length} articles
      </p>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Search size={24} className="text-gray-500" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2">
            No articles found
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            Try adjusting your search or filters
          </p>
          <button
            onClick={() => setSearch("")}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          {/* Mobile: stacked list */}
          <div className="md:hidden space-y-3">
            {filtered.map((article) => (
              <SmallCard key={article.id} article={article} />
            ))}
          </div>

          {/* Desktop: exact bento grid */}
          <div className="hidden md:block">{renderBento()}</div>
        </>
      )}
    </div>
  );
}
