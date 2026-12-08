import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Clock, ArrowUpRight } from "lucide-react";
import { BlogPost } from "../types";

interface ArticleModalProps {
  article: BlogPost;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  const articleUrl = article.url || `https://projects-explained.hashnode.dev/${article.slug}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#084463]/45 backdrop-blur-xs"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl notebook-paper border-3 border-[#084463] rounded-3xl p-6 sm:p-10 shadow-[6px_8px_0_#084463] my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b-2 border-dashed border-[#084463]/25 pb-4 mb-6">
            <div className="flex items-center gap-2 flex-wrap text-xs font-mono-code text-[#084463]">
              <span className="bg-[#6BB9D4]/40 border border-[#084463] px-2.5 py-1 rounded-full font-bold uppercase">
                {article.topic}
              </span>
              <span className="text-[#084463]/80 flex items-center gap-1 font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#2CBAC9]" />
                {article.readTime}
              </span>
            </div>

            <button
              id="close-article-modal"
              onClick={onClose}
              className="p-2 rounded-full bg-[#FFF6D9] hover:bg-[#FFC64F] border-2 border-[#084463] text-[#084463] transition-colors cursor-pointer"
              aria-label="Close Article"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Article Title */}
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#084463] tracking-tight mb-5 leading-tight">
            {article.title}
          </h2>

          {/* Article Summary Lead */}
          <p className="text-base sm:text-lg text-[#084463] font-semibold leading-relaxed mb-6 pb-5 border-b-2 border-dashed border-[#084463]/25">
            {article.description}
          </p>

          {/* Article Body */}
          <div className="space-y-4 text-sm sm:text-base text-[#084463]/90 leading-relaxed">
            {article.content.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-5 border-t-2 border-[#084463]/25 flex flex-wrap items-center justify-between gap-4 text-xs text-[#084463]">
            <span className="font-hand text-xl font-bold">
              field notes by Bhavadharani ✎
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-btn-yellow inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-heading font-extrabold"
              >
                <span>Read Full Article</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-[#084463] text-[#FFFCF0] font-heading font-bold hover:bg-[#2CBAC9] hover:text-[#084463] border-2 border-[#084463] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
