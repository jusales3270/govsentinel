import { useState } from 'react';
import { Layers, Filter, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAlertsStore } from '@/store/alertsStore';

const riskColors = {
  HIGH: '#FF2D2D',
  MEDIUM: '#F59E0B',
  LOW: '#3B82F6',
};

// Mock map zones
const zones = [
  { id: '1', name: 'Centro', x: 50, y: 50, alerts: 5 },
  { id: '2', name: 'Zona Norte', x: 50, y: 25, alerts: 3 },
  { id: '3', name: 'Zona Sul', x: 50, y: 75, alerts: 4 },
  { id: '4', name: 'Zona Leste', x: 75, y: 50, alerts: 2 },
  { id: '5', name: 'Zona Oeste', x: 25, y: 50, alerts: 3 },
  { id: '6', name: 'Jardim Sul', x: 35, y: 80, alerts: 1 },
];

export function Map() {
  const { getFilteredAlerts } = useAlertsStore();
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showAlerts, setShowAlerts] = useState(true);

  const activeAlerts = getFilteredAlerts().filter(a => a.status === 'active' || a.status === 'analyzing');

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Sidebar */}
      <div className="w-80 glass-panel p-4 flex flex-col">
        <h2 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
          Mapa de Incidentes
        </h2>

        {/* Filters */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-[#A8B2C8] text-sm">Camada de calor</span>
            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`w-10 h-5 rounded-full transition-colors relative ${
                showHeatmap ? 'bg-[#FF2D2D]' : 'bg-[rgba(242,245,255,0.2)]'
              }`}
            >
              <div 
                className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                  showHeatmap ? 'left-5' : 'left-0.5'
                }`}
              />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-[#A8B2C8] text-sm">Mostrar alertas</span>
            <button
              onClick={() => setShowAlerts(!showAlerts)}
              className={`w-10 h-5 rounded-full transition-colors relative ${
                showAlerts ? 'bg-[#22C55E]' : 'bg-[rgba(242,245,255,0.2)]'
              }`}
            >
              <div 
                className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                  showAlerts ? 'left-5' : 'left-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass-panel-sm p-3 text-center">
            <div className="font-heading text-2xl font-bold text-[#FF2D2D]">
              {activeAlerts.filter(a => a.severity === 'HIGH').length}
            </div>
            <div className="text-[#A8B2C8] text-xs">Críticos</div>
          </div>
          <div className="glass-panel-sm p-3 text-center">
            <div className="font-heading text-2xl font-bold text-[#F59E0B]">
              {activeAlerts.filter(a => a.severity === 'MEDIUM').length}
            </div>
            <div className="text-[#A8B2C8] text-xs">Médios</div>
          </div>
        </div>

        {/* Alert List */}
        <div className="flex-1 overflow-auto">
          <h3 className="text-[#A8B2C8] text-sm mb-3">Alertas no mapa</h3>
          <div className="space-y-2">
            {activeAlerts.slice(0, 10).map((alert) => (
              <div 
                key={alert.id}
                className="p-3 rounded-lg bg-[rgba(242,245,255,0.03)] hover:bg-[rgba(242,245,255,0.05)] cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: riskColors[alert.severity] }}
                  />
                  <span className="text-[#F2F5FF] text-sm font-medium truncate">
                    {alert.title}
                  </span>
                </div>
                <div className="text-[#A8B2C8] text-xs">
                  {alert.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 glass-panel relative overflow-hidden">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <Button variant="secondary" size="icon" className="bg-[#0D1220] border border-[rgba(242,245,255,0.1)]">
            <Navigation className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="bg-[#0D1220] border border-[rgba(242,245,255,0.1)]">
            <Layers className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="bg-[#0D1220] border border-[rgba(242,245,255,0.1)]">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Map Visualization */}
        <div className="absolute inset-0 bg-[#070A12]">
          {/* Grid */}
          <svg className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <pattern id="mapGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(242,245,255,0.03)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mapGrid)" />
            
            {/* Main roads */}
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(242,245,255,0.08)" strokeWidth="3" />
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(242,245,255,0.08)" strokeWidth="3" />
            <line x1="0" y1="25%" x2="100%" y2="25%" stroke="rgba(242,245,255,0.05)" strokeWidth="2" />
            <line x1="0" y1="75%" x2="100%" y2="75%" stroke="rgba(242,245,255,0.05)" strokeWidth="2" />
            <line x1="25%" y1="0" x2="25%" y2="100%" stroke="rgba(242,245,255,0.05)" strokeWidth="2" />
            <line x1="75%" y1="0" x2="75%" y2="100%" stroke="rgba(242,245,255,0.05)" strokeWidth="2" />
          </svg>

          {/* Zone markers */}
          {zones.map((zone) => {
            const zoneAlerts = activeAlerts.filter(a => a.location.includes(zone.name));
            const hasCritical = zoneAlerts.some(a => a.severity === 'HIGH');
            
            return (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110"
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
              >
                <div className="relative">
                  {/* Heat circle */}
                  {showHeatmap && (
                    <div 
                      className="absolute inset-0 rounded-full animate-pulse"
                      style={{ 
                        width: `${40 + zone.alerts * 10}px`,
                        height: `${40 + zone.alerts * 10}px`,
                        backgroundColor: hasCritical ? '#FF2D2D' : '#F59E0B',
                        opacity: 0.2,
                        transform: 'translate(-50%, -50%)',
                        left: '50%',
                        top: '50%',
                      }}
                    />
                  )}
                  
                  {/* Marker */}
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ 
                      backgroundColor: hasCritical ? '#FF2D2D' : zoneAlerts.length > 0 ? '#F59E0B' : '#3B82F6',
                    }}
                  >
                    <span className="text-white text-xs font-bold">{zone.alerts}</span>
                  </div>
                  
                  {/* Label */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 whitespace-nowrap">
                    <span className="text-[#F2F5FF] text-xs font-medium bg-[rgba(7,10,18,0.9)] px-2 py-0.5 rounded">
                      {zone.name}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Alert pins */}
          {showAlerts && activeAlerts.slice(0, 8).map((alert) => {
            // Generate pseudo-random positions based on alert ID
            const seed = alert.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
            const x = 20 + (seed % 60);
            const y = 20 + ((seed * 7) % 60);
            
            return (
              <div
                key={alert.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div 
                  className="w-4 h-4 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"
                  style={{ backgroundColor: riskColors[alert.severity] }}
                  title={alert.title}
                />
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 glass-panel-sm p-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF2D2D]" />
              <span className="text-[#A8B2C8] text-xs">Alto risco</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              <span className="text-[#A8B2C8] text-xs">Médio risco</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3B82F6]" />
              <span className="text-[#A8B2C8] text-xs">Baixo risco</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
