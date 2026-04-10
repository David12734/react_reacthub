import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import blogs from "../data/reactBlogs.json";
import CodePreview from "../components/CodePreview";
import TopicPill from "../components/TopicPill";
import { getIcon } from "../utils/icons";

export default function ArticleDetail() {
  const { id } = useParams();
  const article = blogs.find((b) => b.id === Number(id));

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20">
        <p className="text-gray-400">Article not found.</p>
        <Link to="/articles" className="text-indigo-400 text-sm mt-3 block">
          ← Back to Articles
        </Link>
      </div>
    );
  }

  const Icon = getIcon(article.icon);

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        to="/articles"
        className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-5 md:mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Articles
      </Link>

      {/* Header Card */}
      <div className="bg-[#161b27] border border-white/8 rounded-2xl p-5 md:p-7 mb-4 md:mb-6">
        <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-5">
          <div
            className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shadow-lg shrink-0`}
          >
            <Icon size={22} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex gap-2 mb-2 flex-wrap">
              <span className="text-xs px-2 py-1 rounded-full bg-white/8 border border-white/10 text-gray-300">
                {article.difficulty}
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-white/8 border border-white/10 text-gray-300">
                {article.category}
              </span>
            </div>
            <h1 className="text-white text-xl md:text-2xl font-extrabold leading-tight">
              {article.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:gap-5 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">
              {article.author[0]}
            </div>
            <span>{article.author}</span>
            <span className="text-gray-600 hidden sm:inline">•</span>
            <span className="hidden sm:inline">{article.role}</span>
          </div>
          <span className="flex items-center gap-1">
            <Clock size={11} /> {article.readTime}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={11} /> {article.date}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#161b27] border border-white/8 rounded-2xl p-5 md:p-7 mb-4 md:mb-6">
        <p className="text-gray-300 leading-relaxed mb-5 md:mb-6 text-sm md:text-base">
          {article.excerpt}
        </p>
        <div className="flex gap-2 flex-wrap">
          {article.tags.map((tag) => (
            <TopicPill key={tag} label={tag} />
          ))}
        </div>
      </div>

      {/* Code snippet */}
      <CodePreview code={article.codeSnippet} title="example.jsx" />
    </div>
  );
}
