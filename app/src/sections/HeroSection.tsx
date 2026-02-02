import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, FileText, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CrisisMetrics } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  metrics: CrisisMetrics;
  onEnter: () => void;
}

export function HeroSection({ metrics, onEnter }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const microLabelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      loadTl
        .fromTo(microLabelRef.current, 
          { y: 12, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.4 }, 
          0.2
        )
        .fromTo(headlineRef.current?.querySelectorAll('.headline-line') || [], 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 
          0.3
        )
        .fromTo(subheadlineRef.current, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5 }, 
          0.6
        )
        .fromTo(ctaRef.current, 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5 }, 
          0.7
        )
        .fromTo(cardRef.current, 
          { x: '18vw', scale: 0.96, opacity: 0 }, 
          { x: 0, scale: 1, opacity: 1, duration: 0.9 }, 
          0.4
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, cardRef.current, microLabelRef.current], {
              opacity: 1, x: 0, y: 0, scale: 1
            });
          }
        }
      });

      // EXIT (70%–100%)
      scrollTl
        .fromTo(headlineRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(subheadlineRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(ctaRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo(cardRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '12vw', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(microLabelRef.current, 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.75
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <img 
        src="/images/hero_control_room.jpg" 
        alt="Control Room" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        {/* Left Content */}
        <div className="absolute left-[6vw] top-[13vh] w-[62vw]">
          {/* Micro Label */}
          <div ref={microLabelRef} className="micro-label mb-6">
            GOVSENTINEL CLOUD CORE
          </div>
          
          {/* Headline */}
          <div ref={headlineRef} className="font-heading text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-[#F2F5FF]">
            <div className="headline-line">Inteligência municipal</div>
            <div className="headline-line">que antecipa crises</div>
            <div className="headline-line">e protege cidades</div>
          </div>
        </div>

        {/* Subheadline */}
        <div 
          ref={subheadlineRef} 
          className="absolute left-[6vw] top-[52vh] w-[34vw] text-[#A8B2C8] text-lg leading-relaxed"
        >
          Correlação automática de dados, alertas priorizados e ações sugeridas—em um único painel.
        </div>

        {/* CTAs */}
        <div ref={ctaRef} className="absolute left-[6vw] top-[66vh] flex gap-4">
          <Button 
            onClick={onEnter}
            size="lg" 
            className="bg-[#FF2D2D] hover:bg-[#E02626] text-white px-6 py-6 text-base font-medium rounded-xl"
          >
            <Shield className="w-5 h-5 mr-2" />
            Acessar Sistema
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => document.getElementById('telemetry')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-[rgba(242,245,255,0.2)] bg-[rgba(13,18,32,0.6)] text-[#F2F5FF] hover:bg-[rgba(13,18,32,0.8)] px-6 py-6 text-base font-medium rounded-xl"
          >
            <FileText className="w-5 h-5 mr-2" />
            Ver Documentação
          </Button>
        </div>

        {/* Hero Dashboard Card */}
        <div 
          ref={cardRef}
          className="absolute right-[4vw] top-[14vh] w-[34vw] h-[72vh] glass-panel p-6 flex flex-col"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="live-indicator" />
              <span className="font-heading text-xl font-semibold text-[#F2F5FF]">Crisis Room</span>
            </div>
            <Activity className="w-5 h-5 text-[#A8B2C8]" />
          </div>

          {/* Metrics */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="glass-panel-sm p-4 flex items-center justify-between">
              <div>
                <div className="text-[#A8B2C8] text-sm mb-1">Alertas críticos</div>
                <div className="font-heading text-3xl font-bold text-[#FF2D2D]">{metrics.criticalAlerts}</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[rgba(255,45,45,0.15)] flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#FF2D2D]" />
              </div>
            </div>

            <div className="glass-panel-sm p-4 flex items-center justify-between">
              <div>
                <div className="text-[#A8B2C8] text-sm mb-1">Em análise</div>
                <div className="font-heading text-3xl font-bold text-[#F59E0B]">{metrics.inAnalysis}</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[rgba(245,158,11,0.15)] flex items-center justify-center">
                <Activity className="w-6 h-6 text-[#F59E0B]" />
              </div>
            </div>

            <div className="glass-panel-sm p-4 flex items-center justify-between">
              <div>
                <div className="text-[#A8B2C8] text-sm mb-1">Resolvidos (24h)</div>
                <div className="font-heading text-3xl font-bold text-[#22C55E]">{metrics.resolved24h}</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#22C55E]" />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-[rgba(242,245,255,0.08)]">
            <div className="flex items-center justify-between text-xs text-[#A8B2C8]">
              <span>Última atualização</span>
              <span>{metrics.lastUpdate.toLocaleTimeString('pt-BR')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
