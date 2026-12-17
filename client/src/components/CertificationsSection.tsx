import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import certificateImage from "@assets/113-alx-ai-starter-kit-certificate-mustafa-muhammad.png";
import { useLang } from "@/contexts/LanguageContext";

const staticCerts = [
  { id: "cert-1", title: "ALX AI Starter Kit", issuer: "ALX Africa", issueDate: "22 May 2025", category: "Artificial Intelligence", imageUrl: certificateImage as string, color: "#7c3aed", emoji: "🤖" },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("visible"); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function CertCard({ cert, delay }: { cert: typeof staticCerts[0]; delay: number }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal card-hover overflow-hidden" style={{ transitionDelay: `${delay}ms` }} data-testid={`card-cert-${cert.id}`}>
      {cert.id === "cert-1" && cert.imageUrl ? (
        <div className="h-36 overflow-hidden select-none" onContextMenu={e => e.preventDefault()} onDragStart={e => e.preventDefault()}>
          <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover pointer-events-none" draggable="false" />
        </div>
      ) : (
        <div className="h-20 flex items-center px-5" style={{ background: `${cert.color}12` }}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{cert.emoji}</span>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: cert.color }}>{cert.category}</span>
          </div>
        </div>
      )}
      <div className="p-5">
        <h3 className="font-semibold text-sm text-foreground mb-1 leading-snug">{cert.title}</h3>
        <p className="text-xs text-muted-foreground mb-3">{cert.issuer}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{cert.issueDate}</span>
        </div>
      </div>
    </div>
  );
}

export default function CertificationsSection() {
  const { t } = useLang();
  const all = staticCerts;

  return (
    <section id="certifications" className="section-padding bg-background border-t border-border">
      <div className="container-max">
        <div className="max-w-2xl mb-14">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">{t.sections.certifications}</h2>
          <p className="section-subtitle">Documented credentials are shown here with the supporting certificate image and details.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {all.map((cert, i) => <CertCard key={cert.id} cert={cert} delay={i * 70} />)}
        </div>
      </div>
    </section>
  );
}
