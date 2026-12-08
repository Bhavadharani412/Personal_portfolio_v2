import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { BLOGS_DATA } from "../data/portfolioData";
import { BlogPost } from "../types";
import { BlogCard } from "./Blogs";
import { ArticleModal } from "./ArticleModal";

interface AllBlogsProps {
  onBack: () => void;
}

export const AllBlogs: React.FC<AllBlogsProps> = ({ onBack }) => {
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  return (
    <section
      id="all-blogs"
      aria-label="All Field Notes & Blogs"
      className="py-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-10"
      >
        <button
          id="all-blogs-back-btn"
          onClick={onBack}
          className="sketch-btn-yellow inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-extrabold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
      </motion.div>

      <div className="mb-12">
        <span className="text-xs font-mono-code tracking-wider uppercase text-[#2CBAC9] font-bold">
          FIELD NOTES ARCHIVE // {BLOGS_DATA.length} ARTICLES
        </span>
        <h2 className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#084463]">
          ALL BLOGS
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#084463]/80 max-w-xl">
          All technical essays, algorithmic explorations, and engineering notes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {BLOGS_DATA.map((blog, idx) => (
          <BlogCard key={blog.id} blog={blog} index={idx} onSelect={setSelectedArticle} />
        ))}
      </div>

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </section>
  );
};
