import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Webhook, Shield, FileJson, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const ingestionFeatures = [
  'POST /api/v1/agent/ingest/',
  'Autenticação por token de tenant',
  'Validação automática de schema',
];

const webhookFeatures = [
  'Notificações para Slack/Teams',
  'Fila de retry com backoff',
  'Logs de entrega',
];

export function IntegrationsSection({ onEnter }: { onEnter: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(headingRef.current, 
        { y: 24, opacity: 0 }, 
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Cards stagger reveal
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card, 
          { y: 40, opacity: 0 }, 
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    if (el) cardsRef.current[index] = el;
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-flowing z-[90] bg-[#070A12] py-24"
    >
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F2F5FF] mb-6">
            Integrações e API
          </h2>
          <p className="text-[#A8B2C8] text-lg leading-relaxed max-w-2xl mx-auto">
            Conecte seu ERP, sistemas de trânsito, saúde e segurança. 
            Ingestão em tempo real via webhooks ou API REST.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Ingestion Card */}
          <div 
            ref={(el) => setCardRef(el, 0)}
            className="glass-panel p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                <Code className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#F2F5FF]">
                Ingestão de Eventos
              </h3>
            </div>

            <ul className="space-y-3 mb-6">
              {ingestionFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <FileJson className="w-4 h-4 text-[#A8B2C8]" />
                  <span className="text-[#F2F5FF] text-sm font-mono">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="glass-panel-sm p-4 bg-[rgba(59,130,246,0.05)]">
              <code className="text-xs text-[#A8B2C8] font-mono block">
                {`curl -X POST https://api.govsentinel.io/v1/agent/ingest/ \\
  -H "X-Tenant-Token: <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"event_type": "incident", "severity": "high"}'`}
              </code>
            </div>
          </div>

          {/* Webhooks Card */}
          <div 
            ref={(el) => setCardRef(el, 1)}
            className="glass-panel p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
                <Webhook className="w-5 h-5 text-[#22C55E]" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#F2F5FF]">
                Webhooks e Alertas
              </h3>
            </div>

            <ul className="space-y-3 mb-6">
              {webhookFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-[#A8B2C8]" />
                  <span className="text-[#F2F5FF] text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="glass-panel-sm p-4 bg-[rgba(34,197,94,0.05)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#22C55E] text-xs">Sistema de webhook ativo</span>
              </div>
              <p className="text-[#A8B2C8] text-xs">
                Receba notificações em tempo real quando novos eventos forem detectados.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onEnter}
            variant="outline"
            size="lg"
            className="border-[rgba(242,245,255,0.2)] bg-transparent text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)]"
          >
            Acessar Documentação
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
