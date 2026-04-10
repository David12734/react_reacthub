import { Clock, ArrowUpRight } from "lucide-react";
import { getIcon } from "../utils/icons";
import TopicPill from "./TopicPill";

export default function ArticleCard({ article, large }) {
  const Icon = getIcon(article.icon);

  if (large) {
    return (
      <div className="bg-[#161b27] border border-white/8 rounded-2xl p-4 md:p-5 cursor-pointer hover:border-white/15 transition-all group h-full flex flex-col">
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
            <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300">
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
              className="group-hover:text-indigo-400 transition-colors"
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
        </div>s
      </div>
    </div>
  );
}
