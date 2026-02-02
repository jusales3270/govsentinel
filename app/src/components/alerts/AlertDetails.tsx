import { X, Clock, MapPin, Building2, AlertTriangle, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAlertsStore } from '@/store/alertsStore';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function AlertDetails() {
    const { selectedAlert, setSelectedAlert } = useAlertsStore();
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (selectedAlert && panelRef.current) {
            gsap.fromTo(panelRef.current,
                { x: '100%', opacity: 0 },
                { x: '0%', opacity: 1, duration: 0.4, ease: 'power3.out' }
            );
        }
    }, [selectedAlert]);

    if (!selectedAlert) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm" onClick={() => setSelectedAlert(null)}>
            <div
                ref={panelRef}
                className="w-full max-w-lg h-full bg-[#0D1220] border-l border-[rgba(242,245,255,0.08)] p-6 shadow-2xl overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <Badge variant="outline" className={`mb-2 ${selectedAlert.severity === 'HIGH' ? 'text-[#FF2D2D] border-[#FF2D2D]/30' :
                                selectedAlert.severity === 'MEDIUM' ? 'text-[#F59E0B] border-[#F59E0B]/30' :
                                    'text-[#3B82F6] border-[#3B82F6]/30'
                            }`}>
                            {selectedAlert.severity} PRIORITY
                        </Badge>
                        <h2 className="font-heading text-2xl font-bold text-[#F2F5FF]">
                            {selectedAlert.title}
                        </h2>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedAlert(null)}>
                        <X className="w-5 h-5 text-[#A8B2C8]" />
                    </Button>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="glass-panel-sm p-3 rounded-lg">
                        <div className="flex items-center gap-2 text-[#A8B2C8] text-sm mb-1">
                            <Clock className="w-4 h-4" /> Tempo
                        </div>
                        <div className="text-[#F2F5FF] font-medium">
                            {selectedAlert.timestamp.toLocaleTimeString()}
                        </div>
                    </div>
                    <div className="glass-panel-sm p-3 rounded-lg">
                        <div className="flex items-center gap-2 text-[#A8B2C8] text-sm mb-1">
                            <Building2 className="w-4 h-4" /> Dept
                        </div>
                        <div className="text-[#F2F5FF] font-medium">
                            {selectedAlert.department}
                        </div>
                    </div>
                    <div className="glass-panel-sm p-3 rounded-lg col-span-2">
                        <div className="flex items-center gap-2 text-[#A8B2C8] text-sm mb-1">
                            <MapPin className="w-4 h-4" /> Localização
                        </div>
                        <div className="text-[#F2F5FF] font-medium">
                            {selectedAlert.location}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                    <h3 className="text-[#F2F5FF] font-medium mb-2">Descrição do Evento</h3>
                    <p className="text-[#A8B2C8] leading-relaxed">
                        {selectedAlert.description}
                    </p>
                </div>

                {/* Infinite Memory Context */}
                <div className="mb-8 p-4 rounded-xl bg-gradient-to-br from-[#3B82F6]/10 to-transparent border border-[#3B82F6]/20">
                    <div className="flex items-center gap-2 mb-3">
                        <BrainCircuit className="w-5 h-5 text-[#3B82F6]" />
                        <h3 className="text-[#F2F5FF] font-semibold">Memória Infinita</h3>
                    </div>

                    {selectedAlert.historicalContext ? (
                        <div className="text-sm text-[#A8B2C8] space-y-2 whitespace-pre-line">
                            {selectedAlert.historicalContext}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 text-sm text-[#A8B2C8] italic">
                            <span className="w-2 h-2 bg-[#3B82F6] rounded-full animate-pulse"></span>
                            Consultando base de conhecimento histórica...
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                    <Button className="w-full bg-[#FF2D2D] hover:bg-[#FF2D2D]/90 text-white">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Acionar Protocolo de Emergência
                    </Button>
                    <Button variant="outline" className="w-full border-[rgba(242,245,255,0.1)] text-[#F2F5FF]">
                        Verificar Câmeras Próximas
                    </Button>
                </div>
            </div>
        </div>
    );
}
