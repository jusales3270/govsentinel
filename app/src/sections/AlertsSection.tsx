import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Alert } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface AlertsSectionProps {
  alerts: Alert[];
}

const severityConfig = {
  HIGH: { 
    color: '#FF2D2D', 
    bgColor: 'rgba(255, 45, 45, 0.15)',
    icon: AlertTriangle,
    label: 'HIGH'
  },
  MEDIUM: { 
    color: '#F59E0B', 
    bgColor: 'rgba(245, 158, 11, 0.15)',
    icon: AlertCircle,
    label: 'MEDIUM'
  },
  LOW: { 
    color: '#3B82F6', 
    bgColor: 'rgba(59, 130, 246, 0.15)',
    icon: Info,
    label: 'LOW'
  },
};

export function AlertsSection({ alerts }: AlertsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const listItemsRef = useRef<HTMLDivElement[]>([]);
  const legendRef = useRef<HTMLDivElement>(null);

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
        }
      });

      // ENTRANCE (0%–30%)
      scrollTl
        .fromTo(leftPanelRef.current, 
          { x: '-60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(rightCardRef.current, 
          { x: '60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        )
        .fromTo(legendRef.current, 
          { scale: 0.9, opacity: 0 }, 
          { scale: 1, opacity: 1, ease: 'none' }, 
          0.12
        );

      // List items stagger
      listItemsRef.current.forEach((item, i) => {
        scrollTl.fromTo(item, 
          { x: '-6vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.10 + i * 0.025
        );
      });

      // EXIT (70%–100%)
      scrollTl
        .fromTo(leftPanelRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(rightCardRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '18vw', opacity: 0, ease: 'power2.in' }, 
          0.70
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const setListItemRef = (el: HTMLDivElement | null, index: number) => {
    if (el) listItemsRef.current[index] = el;
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-30"
    >
      {/* Background Image */}
      <img 
        src="/images/operations_room.jpg" 
        alt="Operations Room" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        {/* Left Panel - Alert List */}
        <div 
          ref={leftPanelRef}
          className="absolute left-[5vw] top-[14vh] w-[44vw] h-[72vh] glass-panel p-6 flex flex-col"
        >
          {/* Header */}
          <div className="micro-label mb-4">ALERTAS & SEVERIDADE</div>
          
          {/* Legend */}
          <div ref={legendRef} className="flex gap-3 mb-6">
            {Object.entries(severityConfig).map(([key, config]) => (
              <div 
                key={key}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: config.bgColor,
                  color: config.color 
                }}
              >
                <config.icon className="w-3.5 h-3.5" />
                {config.label}
              </div>
            ))}
          </div>

          {/* Alert List */}
          <div className="flex-1 overflow-auto scrollbar-hide space-y-3">
            {alerts.slice(0, 8).map((alert, index) => {
              const config = severityConfig[alert.severity];
              const Icon = config.icon;
              
              return (
                <div
                  key={alert.id}
                  ref={(el) => setListItemRef(el, index)}
                  className="glass-panel-sm p-4 flex items-start gap-4 cursor-pointer hover:bg-[rgba(242,245,255,0.03)] transition-colors"
                  style={{ borderLeft: `3px solid ${config.color}` }}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: config.bgColor }}
                  >
                    <Icon className="w-4 h-4" style={{ color: config.color }} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span 
                        className="text-xs font-medium px-2 py-0.5 rounded"
                        style={{ 
                          backgroundColor: config.bgColor,
                          color: config.color 
                        }}
                      >
                        [{alert.severity}]
                      </span>
                      <span className="text-[#A8B2C8] text-xs">
                        {alert.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="text-[#F2F5FF] text-sm font-medium truncate">
                      {alert.title}
                    </div>
                    <div className="text-[#A8B2C8] text-xs">
                      {alert.location}
                    </div>
                  </div>
                  
                  <div 
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ 
                      backgroundColor: alert.status === 'active' ? config.color : 
                                      alert.status === 'analyzing' ? '#F59E0B' : '#22C55E'
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Card - How We Prioritize */}
        <div 
          ref={rightCardRef}
          className="absolute right-[5vw] top-[22vh] w-[40vw] h-[56vh] glass-panel p-8 flex flex-col justify-center"
        >
          <div className="mb-6">
            <div className="w-16 h-16 rounded-full bg-[rgba(255,45,45,0.15)] flex items-center justify-center mb-6">
              <AlertTriangle className="w-8 h-8 text-[#FF2D2D]" />
            </div>
            
            <h3 className="font-heading text-3xl font-bold text-[#F2F5FF] mb-4">
              Como priorizamos
            </h3>
            
            <p className="text-[#A8B2C8] text-lg leading-relaxed">
              Nosso algoritmo pondera severidade, proximidade de escolas/hospitais 
              e histórico de ocorrências para ordenar ações.
            </p>
          </div>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#FF2D2D]" />
              <span className="text-[#F2F5FF] text-sm">Severidade do evento</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="text-[#F2F5FF] text-sm">Proximidade de pontos críticos</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
              <span className="text-[#F2F5FF] text-sm">Histórico de ocorrências</span>
            </div>
          </div>

          <Button 
            variant="outline"
            className="w-fit border-[rgba(242,245,255,0.2)] bg-transparent text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)]"
          >
            Ver regras de prioridade
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
