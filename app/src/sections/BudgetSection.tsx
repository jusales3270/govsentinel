import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { TrendingDown, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const donutData = [
  { name: 'Emergência', value: 45, color: '#FF2D2D' },
  { name: 'Prevenção', value: 35, color: '#3B82F6' },
  { name: 'Operacional', value: 20, color: '#A8B2C8' },
];

const barData = [
  { name: 'Orçado', value: 100, color: '#22C55E' },
  { name: 'Consumido', value: 62, color: '#F59E0B' },
  { name: 'Projetado', value: 85, color: '#3B82F6' },
];

export function BudgetSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const donutRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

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
        .fromTo(headingRef.current, 
          { y: '-18vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(cardRef.current, 
          { y: '80vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.08
        )
        .fromTo(donutRef.current, 
          { scale: 0.9, opacity: 0 }, 
          { scale: 1, opacity: 1, ease: 'none' }, 
          0.14
        )
        .fromTo(barsRef.current, 
          { y: '10vh', scaleY: 0.6, opacity: 0 }, 
          { y: 0, scaleY: 1, opacity: 1, ease: 'none' }, 
          0.16
        )
        .fromTo(summaryRef.current, 
          { x: '8vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.18
        );

      // EXIT (70%–100%)
      scrollTl
        .fromTo(cardRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-16vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(headingRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-[60]"
    >
      {/* Background Image */}
      <img 
        src="/images/municipal_building.jpg" 
        alt="Municipal Building" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center">
        {/* Heading */}
        <div 
          ref={headingRef}
          className="absolute left-[6vw] top-[10vh] w-[40vw]"
        >
          <div className="micro-label mb-4">BUDGET ANALYTICS</div>
          <h2 className="font-heading text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-[#F2F5FF] mb-4">
            Impacto financeiro
          </h2>
          <p className="text-[#A8B2C8] text-lg leading-relaxed">
            Cada alerta inclui uma estimativa de custo de ação vs. custo da inação.
          </p>
        </div>

        {/* Budget Card */}
        <div 
          ref={cardRef}
          className="absolute left-[5vw] top-[34vh] w-[90vw] h-[56vh] glass-panel p-8"
        >
          <div className="flex h-full gap-8">
            {/* Donut Chart */}
            <div ref={donutRef} className="w-[25%] flex flex-col">
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(13, 18, 32, 0.95)',
                        border: '1px solid rgba(242, 245, 255, 0.1)',
                        borderRadius: '12px',
                        color: '#F2F5FF'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Legend */}
              <div className="mt-4 space-y-2">
                {donutData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[#F2F5FF] text-sm">{item.name}</span>
                    <span className="text-[#A8B2C8] text-sm ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bar Chart */}
            <div ref={barsRef} className="w-[40%] flex flex-col">
              <div className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
                Orçamento Executado
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,245,255,0.08)" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#A8B2C8" 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#A8B2C8" 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      domain={[0, 100]}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(13, 18, 32, 0.95)',
                        border: '1px solid rgba(242, 245, 255, 0.1)',
                        borderRadius: '12px',
                        color: '#F2F5FF'
                      }}
                      formatter={(value) => [`${value}%`, '']}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Summary */}
            <div ref={summaryRef} className="w-[35%] flex flex-col justify-center">
              <div className="glass-panel-sm p-6 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-[#22C55E]" />
                  </div>
                  <div>
                    <div className="text-[#A8B2C8] text-sm">Economia estimada</div>
                    <div className="font-heading text-2xl font-bold text-[#22C55E]">R$ 2.3M</div>
                  </div>
                </div>
              </div>

              <div className="glass-panel-sm p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <div className="text-[#A8B2C8] text-sm">Incidentes evitados</div>
                    <div className="font-heading text-2xl font-bold text-[#3B82F6]">18</div>
                  </div>
                </div>
              </div>

              <Button 
                variant="outline"
                className="w-fit border-[rgba(242,245,255,0.2)] bg-transparent text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)]"
              >
                Abrir relatório completo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
