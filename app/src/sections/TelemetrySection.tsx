import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Activity, Zap, TrendingUp, Cpu } from 'lucide-react';
import type { TelemetryData, SystemStatus } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface TelemetrySectionProps {
  data: TelemetryData[];
  status: SystemStatus;
}

export function TelemetrySection({ data, status }: TelemetrySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const statusColRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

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
        .fromTo(panelRef.current, 
          { y: '100vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(statusColRef.current, 
          { x: '-18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        )
        .fromTo(chartRef.current, 
          { y: '18vh', scale: 0.96, opacity: 0 }, 
          { y: 0, scale: 1, opacity: 1, ease: 'none' }, 
          0.10
        )
        .fromTo(metricsRef.current, 
          { x: '14vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.12
        );

      // EXIT (70%–100%)
      scrollTl
        .fromTo(panelRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-22vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(chartRef.current, 
          { scale: 1, opacity: 1 }, 
          { scale: 0.98, opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(statusColRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.74
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="telemetry"
      ref={sectionRef} 
      className="section-pinned z-20"
    >
      {/* Background Image */}
      <img 
        src="/images/server_room.jpg" 
        alt="Server Room" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div 
          ref={panelRef}
          className="absolute left-[5vw] top-[12vh] w-[90vw] h-[76vh] glass-panel p-8"
        >
          {/* Panel Header */}
          <div className="micro-label mb-6">TELEMETRIA EM TEMPO REAL</div>

          <div className="flex h-[calc(100%-3rem)] gap-8">
            {/* Left Column - Status */}
            <div ref={statusColRef} className="w-[22vw] flex flex-col justify-center">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="live-indicator" />
                  <span className="font-heading text-2xl font-semibold text-[#F2F5FF]">
                    Status do Sistema
                  </span>
                </div>
                <div className="text-[#A8B2C8] text-lg">
                  Online • Processando {status.eventsPerDay} eventos/dia
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass-panel-sm p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
                    <Zap className="w-5 h-5 text-[#22C55E]" />
                  </div>
                  <div>
                    <div className="text-[#A8B2C8] text-xs">Latência média</div>
                    <div className="font-heading text-xl font-semibold text-[#F2F5FF]">{status.averageLatency}</div>
                  </div>
                </div>

                <div className="glass-panel-sm p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <div className="text-[#A8B2C8] text-xs">Taxa de acerto</div>
                    <div className="font-heading text-xl font-semibold text-[#F2F5FF]">{status.accuracyRate}</div>
                  </div>
                </div>

                <div className="glass-panel-sm p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[rgba(168,178,200,0.15)] flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-[#A8B2C8]" />
                  </div>
                  <div>
                    <div className="text-[#A8B2C8] text-xs">Modelo</div>
                    <div className="font-heading text-xl font-semibold text-[#F2F5FF]">{status.modelVersion}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center - Chart */}
            <div ref={chartRef} className="flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading text-lg font-semibold text-[#F2F5FF]">
                  Volume de Eventos (24h)
                </span>
                <Activity className="w-5 h-5 text-[#A8B2C8]" />
              </div>
              
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF2D2D" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FF2D2D" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,245,255,0.08)" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#A8B2C8" 
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#A8B2C8" 
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(13, 18, 32, 0.95)',
                        border: '1px solid rgba(242, 245, 255, 0.1)',
                        borderRadius: '12px',
                        color: '#F2F5FF'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="events" 
                      stroke="#FF2D2D" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorEvents)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right - Mini Metrics */}
            <div ref={metricsRef} className="w-[18vw] flex flex-col justify-end">
              <div className="glass-panel-sm p-6 text-center">
                <div className="text-[#A8B2C8] text-sm mb-2">Eventos/hora</div>
                <div className="font-heading text-4xl font-bold text-[#F2F5FF]">1,247</div>
                <div className="text-[#22C55E] text-sm mt-2">+12% vs ontem</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
