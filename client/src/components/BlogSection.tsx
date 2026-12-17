import { useRef, useEffect, useState } from "react";
import { ArrowRight, Clock, Calendar, ChevronDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import type { BlogPost } from "@shared/schema";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function fmtDate(d: Date | string | null | undefined) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function PostCard({ post, delay }: { post: BlogPost & { titleAr?: string | null; excerptAr?: string | null }; delay: number }) {
  const ref = useReveal();
  const [, setLocation] = useLocation();
  const { lang } = useLang();
  const displayTitle = (lang === "ar" && post.titleAr) ? post.titleAr : post.title;
  const displayExcerpt = (lang === "ar" && post.excerptAr) ? post.excerptAr : post.excerpt;

  return (
    <div
      ref={ref}
      className="reveal card-hover flex flex-col group cursor-pointer"
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => setLocation(`/blog/${post.slug}`)}
    >
      {/* Cover image */}
      <div className="relative overflow-hidden rounded-t-xl" style={{ aspectRatio: "16/9" }}>
        <img
          src={post.coverImage || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop&auto=format"}
          alt={displayTitle}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Tags overlay */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {(post.tags || []).slice(0, 2).map(tag => (
            <span key={tag} className="text-xs font-medium px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1" dir={lang === "ar" ? "rtl" : "ltr"}>
        <h3 className="font-bold text-foreground mb-2 leading-snug text-base group-hover:text-primary transition-colors">
          {displayTitle}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4 line-clamp-3">
          {displayExcerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {fmtDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readTime} min
            </span>
          </div>
          <span className="flex items-center gap-1 text-xs font-medium text-primary group-hover:underline">
            {lang === "ar" ? "اقرأ" : "Read"} <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BlogSection() {
  const { t, lang } = useLang();
  const [showAll, setShowAll] = useState(false);

  const { data: apiPosts } = useQuery<BlogPost[]>({
    queryKey: ["sb-blog"],
    queryFn: () => import("@/lib/supabase").then(m => m.fetchBlogPosts(false)),
  });

  const posts = (apiPosts ?? []).filter(p => p.isPublished && p.content?.trim());
  const visible = showAll ? posts : posts.slice(0, 3);
  const hasMore = posts.length > 3;

  return (
    <section id="blog" className="section-padding border-t border-border">
      <div className="container-max">
        <div className="max-w-2xl mb-14">
          <span className="section-eyebrow">{t.blog?.eyebrow ?? "Writing"}</span>
          <h2 className="section-title">{t.blog?.title ?? "Articles & Insights"}</h2>
          <p className="section-subtitle">
            {t.blog?.subtitle ?? "Practical guides, case studies, and deep dives on web development, design, and building for the web."}
          </p>
        </div>

        {posts.length === 0 && <p className="text-muted-foreground">{lang === "ar" ? "ستظهر المقالات هنا عند نشرها." : "Articles will appear here when published."}</p>}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((post, i) => (
            <PostCard key={post.id} post={post} delay={i * 80} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(v => !v)}
              className="btn-outline inline-flex items-center gap-2"
            >
              {showAll ? "Show less" : `View all ${posts.length} articles`}
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
