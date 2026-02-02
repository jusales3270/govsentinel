import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingDown, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface Metric {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
}

const metrics: Metric[] = [
  { label: 'Custo de emergência', value: '-28%', icon: TrendingDown, color: '#22C55E' },
  { label: 'Satisfação pública', value: '+41%', icon: TrendingUp, color: '#3B82F6' },
  { label: 'Uptime do sistema', value: '99.7%', icon: Activity, color: '#F59E0B' },
];

export function ROISection({ onEnter }: { onEnter: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bigStatRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLDivElement>(null);
  const metricBlocksRef = useRef<HTMLDivElement[]>([]);
  const [statValue, setStatValue] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            // Animate big stat number during settle phase (30-50%)
            if (self.progress >= 0.30 && self.progress <= 0.50) {
              const settleProgress = (self.progress - 0.30) / 0.20;
              setStatValue(Math.min(3, Math.floor(settleProgress * 3 * 10) / 10));
            }
          }
        }
      });

      // ENTRANCE (0%–30%)
      scrollTl
        .fromTo(cardRef.current, 
          { scale: 0.92, y: '18vh', opacity: 0 }, 
          { scale: 1, y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(bigStatRef.current, 
          { y: '10vh', scale: 0.9, opacity: 0 }, 
          { y: 0, scale: 1, opacity: 1, ease: 'none' }, 
          0.10
        )
        .fromTo(paragraphRef.current, 
          { y: '6vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.14
        );

      // Metric blocks stagger
      metricBlocksRef.current.forEach((block, i) => {
        scrollTl.fromTo(block, 
          { y: '8vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.16 + i * 0.045
        );
      });

      // EXIT (70%–100%)
      scrollTl
        .fromTo(cardRef.current, 
          { scale: 1, opacity: 1 }, 
          { scale: 0.98, opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(bigStatRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        );

      metricBlocksRef.current.forEach((block) => {
        scrollTl.fromTo(block, 
          { y: 0, opacity: 1 }, 
          { y: '6vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const setMetricBlockRef = (el: HTMLDivElement | null, index: number) => {
    if (el) metricBlocksRef.current[index] = el;
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-[80]"
    >
      {/* Background Image */}
      <img 
        src="/images/city_skyline_night.jpg" 
        alt="City Skyline" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div 
          ref={cardRef}
          className="absolute left-[10vw] top-[16vh] w-[80vw] h-[68vh] glass-panel p-8 flex flex-col"
        >
          {/* Header */}
          <div className="micro-label text-center mb-6">ROI & IMPACTO</div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col justify-center">
            {/* Big Stat */}
            <div ref={bigStatRef} className="text-center mb-8">
              <div className="font-heading text-[clamp(6rem,15vw,12rem)] font-bold text-[#FF2D2D] leading-none">
                {statValue.toFixed(1)}×
              </div>
              <div className="text-[#F2F5FF] text-xl md:text-2xl font-medium mt-4">
                mais rápido na resposta a incidentes críticos
              </div>
            </div>

            {/* Paragraph */}
            <div ref={paragraphRef} className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-[#A8B2C8] text-lg leading-relaxed">
                GovSentinel correlaciona dados em segundos, reduzindo o tempo entre 
                o primeiro sinal e a ação coordenada.
              </p>
            </div>

            {/* Metrics */}
            <div className="flex justify-center gap-6">
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    ref={(el) => setMetricBlockRef(el, index)}
                    className="glass-panel-sm px-8 py-6 text-center min-w-[180px]"
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{ backgroundColor: `${metric.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: metric.color }} />
                    </div>
                    <div 
                      className="font-heading text-3xl font-bold mb-1"
                      style={{ color: metric.color }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-[#A8B2C8] text-sm">{metric.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-6">
            <Button 
              onClick={onEnter}
              size="lg"
              className="bg-[#FF2D2D] hover:bg-[#E02626] text-white px-8 py-6 text-base font-medium rounded-xl"
            >
              Acessar Sistema
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
