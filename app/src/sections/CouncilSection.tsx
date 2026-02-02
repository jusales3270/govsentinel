import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Shield, Car, Heart, TreePine, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface Agent {
  id: string;
  name: string;
  department: string;
  icon: React.ElementType;
  status: 'online' | 'deliberating' | 'offline';
}

const agents: Agent[] = [
  { id: '1', name: 'Agente de Segurança Pública', department: 'Segurança', icon: Shield, status: 'online' },
  { id: '2', name: 'Agente de Trânsito', department: 'Mobilidade', icon: Car, status: 'deliberating' },
  { id: '3', name: 'Agente de Saúde', department: 'Saúde', icon: Heart, status: 'online' },
  { id: '4', name: 'Agente de Meio Ambiente', department: 'Ambiental', icon: TreePine, status: 'online' },
];

export function CouncilSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const agentRowsRef = useRef<HTMLDivElement[]>([]);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [consensus, setConsensus] = useState(87);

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
            // Animate consensus number during settle phase (30-55%)
            if (self.progress >= 0.30 && self.progress <= 0.55) {
              const settleProgress = (self.progress - 0.30) / 0.25;
              setConsensus(Math.min(87, Math.floor(settleProgress * 87)));
            }
          }
        }
      });

      // ENTRANCE (0%–30%)
      scrollTl
        .fromTo(headlineRef.current, 
          { x: '-40vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(panelRef.current, 
          { x: '60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        );

      // Agent rows stagger
      agentRowsRef.current.forEach((row, i) => {
        scrollTl.fromTo(row, 
          { y: '4vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.14 + i * 0.04
        );
      });

      // Badge entrance
      scrollTl.fromTo(badgeRef.current, 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, ease: 'none' }, 
        0.18
      );

      // EXIT (70%–100%)
      scrollTl
        .fromTo(headlineRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(panelRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '12vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(badgeRef.current, 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.72
        );

    }, section);

    return () => ctx.revert();
  }, []);

  const setAgentRowRef = (el: HTMLDivElement | null, index: number) => {
    if (el) agentRowsRef.current[index] = el;
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-50"
    >
      {/* Background Image */}
      <img 
        src="/images/council_room.jpg" 
        alt="Council Room" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        {/* Left Headline Block */}
        <div 
          ref={headlineRef}
          className="absolute left-[6vw] top-[18vh] w-[40vw]"
        >
          <div className="micro-label mb-6">MULTI-AGENT AI</div>
          
          <h2 className="font-heading text-[clamp(2.5rem,4vw,4rem)] font-bold leading-tight text-[#F2F5FF] mb-6">
            Conselho de<br />Agentes
          </h2>
          
          <p className="text-[#A8B2C8] text-lg leading-relaxed max-w-md">
            Especialistas de IA debatem cenários e sugerem ações com base em dados reais.
          </p>
        </div>

        {/* Right Panel */}
        <div 
          ref={panelRef}
          className="absolute right-[5vw] top-[14vh] w-[44vw] h-[72vh] glass-panel p-6 flex flex-col"
        >
          {/* Agent List */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-[#A8B2C8]" />
              <span className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Agentes Ativos
              </span>
            </div>

            <div className="space-y-3">
              {agents.map((agent, index) => {
                const Icon = agent.icon;
                return (
                  <div
                    key={agent.id}
                    ref={(el) => setAgentRowRef(el, index)}
                    className="glass-panel-sm p-4 flex items-center gap-4 hover:bg-[rgba(242,245,255,0.03)] transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="text-[#F2F5FF] text-sm font-medium">
                        {agent.name}
                      </div>
                      <div className="text-[#A8B2C8] text-xs">
                        {agent.department}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div 
                        className={`w-2 h-2 rounded-full ${
                          agent.status === 'online' ? 'bg-[#22C55E]' :
                          agent.status === 'deliberating' ? 'bg-[#F59E0B] animate-pulse' :
                          'bg-[#A8B2C8]'
                        }`} 
                      />
                      <span className="text-[#A8B2C8] text-xs capitalize">
                        {agent.status === 'deliberating' ? 'deliberando' : agent.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Consensus Badge */}
          <div 
            ref={badgeRef}
            className="mt-6 glass-panel-sm p-6 flex items-center justify-between"
          >
            <div>
              <div className="text-[#A8B2C8] text-sm mb-1">Consenso da IA</div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />
                <span className="font-heading text-3xl font-bold text-[#F2F5FF]">
                  {consensus}%
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-[#A8B2C8] text-xs mb-1">Ação recomendada</div>
              <div className="text-[#F2F5FF] text-sm font-medium max-w-[200px]">
                Mobilizar equipe de emergência
              </div>
            </div>
          </div>

          {/* CTA */}
          <Button 
            variant="outline"
            className="w-full mt-4 border-[rgba(242,245,255,0.2)] bg-transparent text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)]"
          >
            Ver exemplo de deliberação
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
