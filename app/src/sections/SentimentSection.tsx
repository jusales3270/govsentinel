import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { Twitter, Instagram, Facebook, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface SentimentData {
  name: string;
  value: number;
  color: string;
}

interface Channel {
  name: string;
  icon: React.ElementType;
  mentions: number;
}

const initialSentiment: SentimentData[] = [
  { name: 'Positivo', value: 34, color: '#22C55E' },
  { name: 'Neutro', value: 41, color: '#A8B2C8' },
  { name: 'Negativo', value: 25, color: '#FF2D2D' },
];

const channels: Channel[] = [
  { name: 'Twitter / X', icon: Twitter, mentions: 1247 },
  { name: 'Instagram', icon: Instagram, mentions: 892 },
  { name: 'Facebook', icon: Facebook, mentions: 634 },
  { name: '156 Municipal', icon: Phone, mentions: 423 },
];

export function SentimentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const sentimentRowsRef = useRef<HTMLDivElement[]>([]);
  const channelIconsRef = useRef<HTMLDivElement[]>([]);
  const [sentiment, setSentiment] = useState<SentimentData[]>(initialSentiment);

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
            // Animate sentiment percentages during settle phase (30-50%)
            if (self.progress >= 0.30 && self.progress <= 0.50) {
              const settleProgress = (self.progress - 0.30) / 0.20;
              setSentiment(prev => prev.map(s => ({
                ...s,
                value: Math.min(s.value, Math.floor(initialSentiment.find(is => is.name === s.name)!.value * settleProgress) + 5)
              })));
            }
          }
        }
      });

      // ENTRANCE (0%–30%)
      scrollTl
        .fromTo(leftCardRef.current, 
          { x: '-60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(rightCardRef.current, 
          { x: '60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        );

      // Sentiment rows stagger
      sentimentRowsRef.current.forEach((row, i) => {
        scrollTl.fromTo(row, 
          { y: '3vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.14 + i * 0.03
        );
      });

      // Channel icons
      channelIconsRef.current.forEach((icon, i) => {
        scrollTl.fromTo(icon, 
          { scale: 0.85, opacity: 0 }, 
          { scale: 1, opacity: 1, ease: 'none' }, 
          0.16 + i * 0.035
        );
      });

      // EXIT (70%–100%)
      scrollTl
        .fromTo(leftCardRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-14vw', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo(rightCardRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '14vw', opacity: 0, ease: 'power2.in' }, 
          0.70
        );

    }, section);

    return () => ctx.revert();
  }, []);

  // Live update sentiment
  useEffect(() => {
    const interval = setInterval(() => {
      setSentiment(prev => prev.map(s => ({
        ...s,
        value: Math.min(100, Math.max(0, s.value + (Math.random() - 0.5) * 2))
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const setSentimentRowRef = (el: HTMLDivElement | null, index: number) => {
    if (el) sentimentRowsRef.current[index] = el;
  };

  const setChannelIconRef = (el: HTMLDivElement | null, index: number) => {
    if (el) channelIconsRef.current[index] = el;
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-[70]"
    >
      {/* Background Image */}
      <img 
        src="/images/city_street.jpg" 
        alt="City Street" 
        className="bg-cover-image"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center gap-[4vw]">
        {/* Left Card - Sentiment */}
        <div 
          ref={leftCardRef}
          className="w-[44vw] h-[72vh] glass-panel p-6 flex flex-col"
        >
          <div className="micro-label mb-4">SENTIMENTO SOCIAL</div>
          
          <h3 className="font-heading text-2xl font-bold text-[#F2F5FF] mb-6">
            Cidadão Observatório
          </h3>

          {/* Pie Chart */}
          <div className="flex-1 min-h-0 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentiment}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentiment.map((entry, index) => (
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
                  formatter={(value) => [`${Number(value).toFixed(1)}%`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Sentiment Breakdown */}
          <div className="space-y-3">
            {sentiment.map((item, index) => (
              <div
                key={item.name}
                ref={(el) => setSentimentRowRef(el, index)}
                className="flex items-center gap-3"
              >
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[#F2F5FF] text-sm flex-1">{item.name}</span>
                <span className="font-heading text-lg font-semibold text-[#F2F5FF]">
                  {item.value.toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card - Channels */}
        <div 
          ref={rightCardRef}
          className="w-[44vw] h-[72vh] glass-panel p-6 flex flex-col"
        >
          <div className="micro-label mb-4">CANAIS MONITORADOS</div>
          
          <h3 className="font-heading text-2xl font-bold text-[#F2F5FF] mb-6">
            Fontes de Dados
          </h3>

          {/* Channel List */}
          <div className="flex-1 space-y-4">
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.name}
                  ref={(el) => setChannelIconRef(el, index)}
                  className="glass-panel-sm p-4 flex items-center gap-4 hover:bg-[rgba(242,245,255,0.03)] transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#3B82F6]" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="text-[#F2F5FF] text-base font-medium">
                      {channel.name}
                    </div>
                    <div className="text-[#A8B2C8] text-xs">
                      Monitorando em tempo real
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-heading text-xl font-semibold text-[#F2F5FF]">
                      {channel.mentions.toLocaleString()}
                    </div>
                    <div className="text-[#A8B2C8] text-xs">menções</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <Button 
            variant="outline"
            className="w-full mt-4 border-[rgba(242,245,255,0.2)] bg-transparent text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)]"
          >
            Configurar alertas de sentimento
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
