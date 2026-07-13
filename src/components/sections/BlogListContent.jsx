// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";

// const fadeUp = {
//   hidden: { opacity: 0, y: 24 },
//   show: (delay = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
//   }),
// };

// export default function BlogListContent({ posts }) {
//   return (
//     <section className="pt-40 pb-24 md:pb-32 px-6 min-h-screen">
//       <div className="max-w-7xl mx-auto">
//         <motion.p
//           initial="hidden"
//           animate="show"
//           custom={0}
//           variants={fadeUp}
//           className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4"
//         >
//           Writing
//         </motion.p>
//         <motion.h1
//           initial="hidden"
//           animate="show"
//           custom={0.1}
//           variants={fadeUp}
//           className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-16"
//         >
//           Blog
//         </motion.h1>

//         <div className="space-y-6">
//           {posts.map((post, i) => (
//             <motion.div
//               key={post.slug}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{
//                 duration: 0.6,
//                 delay: i * 0.1,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//               whileHover={{ x: 6 }}
//             >
//               <Link
//                 href={`/blog/${post.slug}`}
//                 className="group block p-6 md:p-8 rounded-2xl bg-surface border border-border hover:border-accent transition-colors duration-300"
//               >
//                 <div className="flex items-center gap-3 mb-4 text-xs font-mono text-text-secondary">
//                   {post.coverImage && (
//                     <div className="w-full h-48 rounded-xl overflow-hidden mb-5">
//                       <img
//                         src={post.coverImage}
//                         alt={post.title}
//                         className="w-full h-full object-cover"
//                       />
//                     </div>
//                   )}
//                   <span>
//                     {new Date(post.publishedAt).toLocaleDateString("en-US", {
//                       month: "short",
//                       day: "numeric",
//                       year: "numeric",
//                     })}
//                   </span>
//                   <span>•</span>
//                   <span>{post.readTime}</span>
//                 </div>

//                 <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
//                   {post.title}
//                 </h2>

//                 <p className="text-text-secondary mb-5">{post.excerpt}</p>

//                 <div className="flex items-center justify-between">
//                   <div className="flex flex-wrap gap-2">
//                     {post.tags.map((tag) => (
//                       <span
//                         key={tag}
//                         className="text-xs px-3 py-1 rounded-full bg-surface-alt text-text-secondary font-mono"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                   <span className="text-accent text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
//                     Read →
//                   </span>
//                 </div>
//               </Link>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function BlogListContent({ posts }) {
  return (
    <section className="pt-28 md:pt-40 pb-16 md:pb-32 px-4 sm:px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {" "}
        {/* Changed max-w-7xl to max-w-4xl for a much better reading list width */}
        <motion.p
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="text-accent text-xs sm:text-sm font-mono tracking-[0.2em] uppercase mb-3 sm:mb-4"
        >
          Writing
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="text-[clamp(2rem,6vw,3.5rem)] font-bold mb-8 md:mb-16"
        >
          Blog
        </motion.h1>
        <div className="space-y-4 sm:space-y-6">
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: Math.min(i * 0.05, 0.3), // Prevents late lag if list is long
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ x: 4 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block p-5 sm:p-6 md:p-8 rounded-2xl bg-surface border border-border hover:border-accent transition-colors duration-300"
              >
                {/* 1. FIXED IMAGE CONTAINER: Moved OUTSIDE the inline flex-row metadata container */}
                {post.coverImage && (
                  <div className="w-full aspect-21/9 sm:aspect-3/1 rounded-xl overflow-hidden mb-5 bg-surface-alt">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* 2. Metadata row */}
                <div className="flex items-center gap-3 mb-3 text-[11px] sm:text-xs font-mono text-text-secondary">
                  <span>
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-border">•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* 3. Typography responsiveness */}
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h2>

                <p className="text-text-secondary text-xs sm:text-sm md:text-base mb-5 line-clamp-2 sm:line-clamp-3">
                  {post.excerpt}
                </p>

                {/* 4. Footer alignments */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-xs px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-surface-alt text-text-secondary font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-accent text-xs sm:text-sm font-medium flex items-center gap-1.5 group-hover:gap-2.5 transition-all whitespace-nowrap">
                    Read{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}