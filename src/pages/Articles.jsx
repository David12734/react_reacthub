import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import blogs from "../data/reactBlogs.json";
import ArticleCard from "../components/ArticleCard";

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

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-white text-2xl md:text-3xl font-extrabold mb-5 md:mb-6">
        All Articles
      </h1>

      {/* Search + Filters */}
      <div className="flex gap-2 md:gap-3 mb-3 md:mb-4">
        <div className="flex-1 flex items-center gap-2 bg-[#161b27] border border-white/10 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-sm">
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

      {/* Grid or Empty State */}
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
          {/* Mobile: simple stacked list */}
          <div className="md:hidden space-y-3">
            {filtered.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* Desktop: bento grid */}
          <div className="hidden md:grid grid-cols-3 gap-4 auto-rows-auto">
            {filtered[0] && (
              <div className="row-span-2">
                <ArticleCard article={filtered[0]} large />
              </div>
            )}
            {filtered.slice(1).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
