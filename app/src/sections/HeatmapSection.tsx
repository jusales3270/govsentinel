import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Zone {
  id: string;
  name: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  incidentCount: number;
  x: number;
  y: number;
}

const zones: Zone[] = [
  { id: '1', name: 'Centro', riskLevel: 'critical', incidentCount: 47, x: 50, y: 45 },
  { id: '2', name: 'Zona Norte', riskLevel: 'medium', incidentCount: 23, x: 50, y: 25 },
  { id: '3', name: 'Zona Sul', riskLevel: 'high', incidentCount: 34, x: 50, y: 70 },
  { id: '4', name: 'Zona Leste', riskLevel: 'low', incidentCount: 12, x: 75, y: 45 },
  { id: '5', name: 'Zona Oeste', riskLevel: 'medium', incidentCount: 19, x: 25, y: 45 },
  { id: '6', name: 'Jardim Sul', riskLevel: 'low', incidentCount: 8, x: 35, y: 75 },
];

const riskColors = {
  low: '#3B82F6',
  medium: '#F59E0B',
  high: '#F97316',
  critical: '#FF2D2D',
};

const riskLabels = {
  low: 'Baixo',
  medium: 'Médio',
  high: 'Alto',
  critical: 'Crítico',
};

export function HeatmapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mapContentRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);
  const metricRef = useRef<HTMLDivElement>(null);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);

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
        .fromTo(cardRef.current, 
          { scale: 0.86, y: '18vh', opacity: 0 }, 
          { scale: 1, y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(mapContentRef.current, 
          { scale: 1.06, opacity: 0 }, 
          { scale: 1, opacity: 1, ease: 'none' }, 
          0.10
        )
        .fromTo([legendRef.current, metricRef.current], 
          { y: '10vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.14
        );

      // SETTLE (30%–70%): Heatmap intensifies
      scrollTl.fromTo(mapContentRef.current, 
        { opacity: 0.65 }, 
        { opacity: 0.95, ease: 'none' }, 
        0.30
      );

      // EXIT (70%–100%)
      scrollTl
        .fromTo(cardRef.current, 
          { scale: 1, y: 0, opacity: 1 }, 
          { scale: 0.96, y: '-14vh', opacity: 0, ease: 'power2.in' }, 
          0.70
        )
        .fromTo([legendRef.current, metricRef.current], 
          { y: 0, opacity: 1 }, 
          { y: '6vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned z-40"
    >
      {/* Background Image */}
      <img 
        src="/images/aerial_city.jpg" 
        alt="Aerial City" 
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
          className="absolute left-[18vw] top-[12vh] w-[64vw] h-[76vh] glass-panel p-6 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="micro-label">MAPA DE CALOR & RISCO</div>
            <div className="flex items-center gap-2 text-[#A8B2C8] text-xs">
              <Clock className="w-4 h-4" />
              Atualizado a cada 60s
            </div>
          </div>

          {/* Map Content */}
          <div ref={mapContentRef} className="flex-1 relative bg-[rgba(7,10,18,0.5)] rounded-xl overflow-hidden">
            {/* Simplified City Map */}
            <div className="absolute inset-0">
              {/* Grid lines representing streets */}
              <svg className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(242,245,255,0.05)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Main roads */}
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(242,245,255,0.1)" strokeWidth="3" />
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(242,245,255,0.1)" strokeWidth="3" />
                <line x1="0" y1="25%" x2="100%" y2="25%" stroke="rgba(242,245,255,0.06)" strokeWidth="2" />
                <line x1="0" y1="75%" x2="100%" y2="75%" stroke="rgba(242,245,255,0.06)" strokeWidth="2" />
                <line x1="25%" y1="0" x2="25%" y2="100%" stroke="rgba(242,245,255,0.06)" strokeWidth="2" />
                <line x1="75%" y1="0" x2="75%" y2="100%" stroke="rgba(242,245,255,0.06)" strokeWidth="2" />
              </svg>

              {/* Zone markers */}
              {zones.map((zone) => (
                <button
                  key={zone.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-110"
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  onClick={() => setSelectedZone(zone)}
                >
                  <div 
                    className="relative"
                    style={{
                      width: `${Math.max(40, zone.incidentCount * 1.5)}px`,
                      height: `${Math.max(40, zone.incidentCount * 1.5)}px`,
                    }}
                  >
                    {/* Heat circle */}
                    <div 
                      className="absolute inset-0 rounded-full animate-pulse"
                      style={{ 
                        backgroundColor: riskColors[zone.riskLevel],
                        opacity: 0.3,
                      }}
                    />
                    <div 
                      className="absolute inset-2 rounded-full flex items-center justify-center"
                      style={{ 
                        backgroundColor: riskColors[zone.riskLevel],
                        opacity: 0.6,
                      }}
                    >
                      <span className="text-white text-xs font-bold">{zone.incidentCount}</span>
                    </div>
                  </div>
                  
                  {/* Label */}
                  <div 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 whitespace-nowrap"
                  >
                    <span className="text-[#F2F5FF] text-xs font-medium bg-[rgba(7,10,18,0.8)] px-2 py-1 rounded">
                      {zone.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Zone Info */}
            {selectedZone && (
              <div className="absolute bottom-4 left-4 right-4 glass-panel-sm p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-heading text-lg font-semibold text-[#F2F5FF]">
                      {selectedZone.name}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: riskColors[selectedZone.riskLevel] }}
                      />
                      <span className="text-[#A8B2C8] text-sm">
                        Risco {riskLabels[selectedZone.riskLevel]}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-heading text-2xl font-bold text-[#F2F5FF]">
                      {selectedZone.incidentCount}
                    </div>
                    <div className="text-[#A8B2C8] text-xs">incidentes</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4">
            {/* Legend */}
            <div ref={legendRef} className="flex items-center gap-4">
              <span className="text-[#A8B2C8] text-xs">Risco:</span>
              <div className="flex items-center gap-3">
                {Object.entries(riskLabels).map(([key, label]) => (
                  <div key={key} className="flex items-center gap-1.5">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: riskColors[key as keyof typeof riskColors] }}
                    />
                    <span className="text-[#F2F5FF] text-xs">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metric */}
            <div ref={metricRef} className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF2D2D]" />
              <span className="text-[#F2F5FF] text-sm font-medium">6 zonas monitoradas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
