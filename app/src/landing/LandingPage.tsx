import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from '@/sections/HeroSection';
import { TelemetrySection } from '@/sections/TelemetrySection';
import { AlertsSection } from '@/sections/AlertsSection';
import { HeatmapSection } from '@/sections/HeatmapSection';
import { CouncilSection } from '@/sections/CouncilSection';
import { BudgetSection } from '@/sections/BudgetSection';
import { SentimentSection } from '@/sections/SentimentSection';
import { ROISection } from '@/sections/ROISection';
import { IntegrationsSection } from '@/sections/IntegrationsSection';
import { ContactSection } from '@/sections/ContactSection';
import { useAlertsStore } from '@/store/alertsStore';
import { useTelemetryStore } from '@/store/telemetryStore';

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  onEnter: () => void;
}

export function LandingPage({ onEnter }: LandingPageProps) {
  const mainRef = useRef<HTMLElement>(null);
  const { metrics } = useAlertsStore();
  const { data: telemetryData, status } = useTelemetryStore();
  const { alerts } = useAlertsStore();


  return (
    <main ref={mainRef} className="relative bg-[#070A12]">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Pinned Sections (z-index stacking) */}
      <HeroSection metrics={metrics} onEnter={onEnter} />
      <TelemetrySection data={telemetryData} status={status} />
      <AlertsSection alerts={alerts} />
      <HeatmapSection />
      <CouncilSection />
      <BudgetSection />
      <SentimentSection />
      <ROISection onEnter={onEnter} />

      {/* Flowing Sections */}
      <IntegrationsSection onEnter={onEnter} />
      <ContactSection onEnter={onEnter} />
    </main>
  );
}
