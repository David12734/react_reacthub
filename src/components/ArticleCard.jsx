import { Clock, ArrowUpRight } from "lucide-react";
import { getIcon } from "../utils/icons";
import TopicPill from "./TopicPill";
 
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

export default function ArticleCard({ article, large }) {
  const Icon = getIcon(article.icon);
  const cardBg =
    cardBgMap[article.color] ||
    "bg-[#161b27] border-white/8 hover:border-white/15";

  if (large) {
    return (
      <div
        className={`${cardBg} border rounded-2xl p-4 md:p-5 cursor-pointer transition-all group h-full flex flex-col`}
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shadow-lg`}
          >
            <Icon size={18} className="text-white" />
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-white/8 border border-white/10 text-gray-300">
            {article.difficulty}
          </span>
        </div>

        <h3 className="text-white font-bold text-base md:text-lg leading-snug mb-2">
          {article.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-gray-300">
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
          <div className="flex items-center gap-2 md:gap-3 text-gray-500">
            <span className="flex items-center gap-1 text-xs">
              <Clock size={11} /> {article.readTime}
            </span>
            <ArrowUpRight
              size={14}
              className="group-hover:text-white transition-colors"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#161b27] border border-white/8 rounded-2xl p-3 md:p-4 cursor-pointer hover:border-white/15 transition-all group flex items-center gap-3">
      <div
        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shrink-0 shadow-md`}
      >
        <Icon size={15} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold truncate">
          {article.title}
        </p>
        <p className="text-gray-500 text-xs truncate">{article.author}</p>
        <div className="flex gap-1.5 mt-1.5 flex-wrap">
          {article.tags.slice(0, 2).map((tag) => (
            <TopicPill key={tag} label={tag} small />
          ))}
        </div>
      </div>
    </div>
  );
}
