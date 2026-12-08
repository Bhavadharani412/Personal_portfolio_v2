import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Clock, Plus, Minus, NotebookPen } from "lucide-react";
import { BLOGS_DATA } from "../data/portfolioData";
import { BlogPost } from "../types";
import { ArticleModal } from "./ArticleModal";
import { trackEvent } from "../utils/analytics";
import { DoodlePencil, SquiggleUnderline } from "./Doodles";

interface BlogCardProps {
  blog: BlogPost;
  index: number;
  onSelect: (blog: BlogPost) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog, index, onSelect }) => {
  const articleUrl = blog.url || `https://projects-explained.hashnode.dev/${blog.slug}`;
  const isLinkedIn = articleUrl.includes("linkedin.com");

  return (
    <motion.article
      key={blog.id}
      id={`blog-card-${blog.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
      onClick={() => {
        trackEvent("article_click", { id: blog.id, title: blog.title });
        onSelect(blog);
      }}
      className="group relative notebook-paper border-2 border-[#084463] rounded-2xl shadow-[4px_5px_0_#084463] hover:-translate-y-1 hover:shadow-[6px_7px_0_#084463] transition-all cursor-pointer pl-9 pr-6 py-6 flex flex-col justify-between overflow-visible"
    >
      {/* Masking Tape Strip on Alternate Cards */}
      {index % 2 === 0 && (
        <div
          className="pointer-events-none absolute -top-2.5 right-5 w-14 h-4 rotate-12 bg-[#FFC64F]/85 border border-[#084463]/60 rounded-xs shadow-2xs"
          aria-hidden="true"
        />
      )}

      {/* Spiral Notebook Rings on Left Spine */}
      <div
        className="pointer-events-none absolute left-0 top-5 bottom-5 w-5 flex flex-col justify-between items-center"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <div key={r} className="flex items-center -ml-2.5">
            <span className="w-3.5 h-2 rounded-full bg-[#6BB9D4] border-[1.8px] border-[#084463]" />
            <span className="w-2 h-2 rounded-full bg-[#084463] -ml-0.5" />
          </div>
        ))}
      </div>

      {/* Red/Cyan Vertical Notebook Margin Rule */}
      <div
        className="pointer-events-none absolute left-7 top-0 bottom-0 w-[1.5px] bg-[#2CBAC9]/45"
        aria-hidden="true"
      />

      <div>
        {/* Topic Sticker & Reading Time */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-[#6BB9D4]/35 border border-[#084463] font-mono-code text-[10px] font-bold uppercase text-[#084463] truncate max-w-[190px]">
            {blog.topic}
          </span>
          <span className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold text-[#084463]/75">
            <Clock className="w-3 h-3 text-[#2CBAC9]" />
            {blog.readTime}
          </span>
        </div>

        {/* Editorial Title */}
        <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#084463] group-hover:text-[#2CBAC9] transition-colors leading-snug mb-2.5">
          {blog.title}
        </h3>

        {/* Summary Excerpt */}
        <p className="text-xs sm:text-sm text-[#084463]/85 leading-relaxed line-clamp-3">
          {blog.description}
        </p>
      </div>

      {/* Bottom Row + Curled Page Corner */}
      <div className="mt-6 pt-3.5 border-t-2 border-dashed border-[#084463]/20 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(blog);
          }}
          className="font-hand text-lg font-bold text-[#084463] hover:text-[#2CBAC9] cursor-pointer"
        >
          peek field notes →
        </button>

        <a
          href={articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            trackEvent("article_click", { id: blog.id, external: true });
          }}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFC64F] hover:bg-[#ffd472] border-2 border-[#084463] text-xs font-heading font-extrabold text-[#084463] transition-colors"
        >
          <span>{isLinkedIn ? "LinkedIn" : "Read"}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.article>
  );
};

export const Blogs: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [showAllBlogs, setShowAllBlogs] = useState(false);

  const featuredArticles = BLOGS_DATA.slice(0, 3);
  const remainingArticles = BLOGS_DATA.slice(3);

  return (
    <section
      id="blogs"
      aria-label="Blogs — Field Notes & Technical Writing"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#6BB9D4]/45 border-2 border-[#084463] shadow-[2px_2px_0_#084463] flex items-center justify-center mt-1 shrink-0">
            <NotebookPen className="w-5 h-5 text-[#084463]" />
          </div>
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider font-bold text-[#2CBAC9]">
              04 // FIELD NOTES & WRITING
            </span>
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#084463] tracking-tight mt-0.5">
                BLOGS
              </h2>
              <DoodlePencil className="w-6 h-6 rotate-6" />
            </div>
            <SquiggleUnderline className="w-28 h-3 mt-0.5" color="#2CBAC9" />
          </div>
        </div>

        <p className="font-hand text-2xl text-[#084463]/85">
          learning out loud & writing down what sticks ✎
        </p>
      </div>

      {/* Three Featured Notebook Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {featuredArticles.map((blog, idx) => (
          <BlogCard key={blog.id} blog={blog} index={idx} onSelect={setSelectedArticle} />
        ))}
      </div>

      {/* Remaining Articles Revealed Inline */}
      <AnimatePresence>
        {showAllBlogs && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {remainingArticles.map((blog, idx) => (
                <BlogCard key={blog.id} blog={blog} index={idx + 3} onSelect={setSelectedArticle} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* "Read All Blogs" Button */}
      <div className="mt-12 flex justify-center">
        <button
          id="read-all-blocks-btn"
          onClick={() => setShowAllBlogs((prev) => !prev)}
          aria-expanded={showAllBlogs}
          className="sketch-btn-yellow inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-heading font-extrabold text-sm cursor-pointer"
        >
          {showAllBlogs ? (
            <>
              <Minus className="w-4 h-4" />
              <span>Show Featured Field Notes</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Read All Field Notes ({BLOGS_DATA.length})</span>
            </>
          )}
        </button>
      </div>

      {/* Full Notebook Article Reader Modal */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </section>
  );
};
