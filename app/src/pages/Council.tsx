import { useState } from 'react';
import { Users, MessageSquare, CheckCircle2, XCircle, HelpCircle, Play, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useCouncilStore } from '@/store/councilStore';
import { useAlertsStore } from '@/store/alertsStore';

const statusConfig = {
  online: { label: 'Online', color: '#22C55E', bgColor: 'rgba(34, 197, 94, 0.15)' },
  deliberating: { label: 'Deliberando', color: '#F59E0B', bgColor: 'rgba(245, 158, 11, 0.15)' },
  offline: { label: 'Offline', color: '#A8B2C8', bgColor: 'rgba(168, 178, 200, 0.15)' },
};

const voteConfig = {
  approve: { icon: CheckCircle2, color: '#22C55E', label: 'Aprova' },
  reject: { icon: XCircle, color: '#FF2D2D', label: 'Rejeita' },
  abstain: { icon: HelpCircle, color: '#A8B2C8', label: 'Abstém' },
};

export function Council() {
  const { agents, activeDecision, simulateDeliberation } = useCouncilStore();
  const { alerts } = useAlertsStore();
  const [isDeliberating, setIsDeliberating] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const activeAlerts = alerts.filter(a => a.status === 'active' || a.status === 'analyzing');

  const handleDeliberate = async () => {
    if (!selectedAlert) return;
    setIsDeliberating(true);
    await simulateDeliberation(selectedAlert);
    setIsDeliberating(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Conselho de Agentes IA</h1>
        <p className="text-[#A8B2C8] text-sm mt-1">
          Agentes especializados debatem e recomendam ações
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agents List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-5">
              <Users className="w-5 h-5 text-[#A8B2C8]" />
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Agentes Ativos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agents.map((agent) => {
                const status = statusConfig[agent.status];
                
                return (
                  <div 
                    key={agent.id}
                    className="glass-panel-sm p-4 flex items-center gap-4"
                  >
                    <img 
                      src={agent.avatar} 
                      alt={agent.name}
                      className="w-12 h-12 rounded-full bg-[rgba(242,245,255,0.1)]"
                    />
                    
                    <div className="flex-1">
                      <div className="text-[#F2F5FF] font-medium">{agent.name}</div>
                      <div className="text-[#A8B2C8] text-sm">{agent.department}</div>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <div 
                          className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs"
                          style={{ 
                            backgroundColor: status.bgColor,
                            color: status.color 
                          }}
                        >
                          <div 
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: status.color }}
                          />
                          {status.label}
                        </div>
                        
                        <div className="text-[#A8B2C8] text-xs">
                          Confiança: {agent.confidence}%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Deliberation Panel */}
          <div className="glass-panel p-5">
            <div className="flex items-center gap-3 mb-5">
              <MessageSquare className="w-5 h-5 text-[#A8B2C8]" />
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Nova Deliberação
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[#A8B2C8] text-sm mb-2 block">
                  Selecionar alerta para análise
                </label>
                <select
                  value={selectedAlert || ''}
                  onChange={(e) => setSelectedAlert(e.target.value)}
                  className="w-full bg-[rgba(242,245,255,0.03)] border border-[rgba(242,245,255,0.08)] rounded-lg px-3 py-2 text-[#F2F5FF]"
                >
                  <option value="">Selecione um alerta...</option>
                  {activeAlerts.map((alert) => (
                    <option key={alert.id} value={alert.id}>
                      [{alert.severity}] {alert.title} - {alert.location}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                onClick={handleDeliberate}
                disabled={!selectedAlert || isDeliberating}
                className="w-full bg-[#FF2D2D] hover:bg-[#E02626] text-white"
              >
                {isDeliberating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Deliberando...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Iniciar Deliberação
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Decision Result */}
        <div className="glass-panel p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-5">
            Resultado da Deliberação
          </h2>

          {activeDecision ? (
            <div className="space-y-5">
              {/* Consensus */}
              <div className="text-center">
                <div className="text-[#A8B2C8] text-sm mb-2">Consenso</div>
                <div className="font-heading text-5xl font-bold text-[#FF2D2D]">
                  {activeDecision.consensus}%
                </div>
                <Progress 
                  value={activeDecision.consensus} 
                  className="mt-3 h-2 bg-[rgba(242,245,255,0.1)]"
                />
              </div>

              {/* Recommendation */}
              <div className="glass-panel-sm p-4">
                <div className="text-[#A8B2C8] text-sm mb-2">Ação Recomendada</div>
                <div className="text-[#F2F5FF] font-medium">
                  {activeDecision.recommendedAction}
                </div>
              </div>

              {/* Votes */}
              <div>
                <div className="text-[#A8B2C8] text-sm mb-3">Votos dos Agentes</div>
                <div className="space-y-2">
                  {activeDecision.agents.map((vote) => {
                    const agent = agents.find(a => a.id === vote.agentId);
                    const voteConfig_item = voteConfig[vote.vote];
                    const Icon = voteConfig_item.icon;
                    
                    return (
                      <div 
                        key={vote.agentId}
                        className="flex items-center justify-between p-2 rounded-lg bg-[rgba(242,245,255,0.03)]"
                      >
                        <div className="flex items-center gap-2">
                          <img 
                            src={agent?.avatar} 
                            alt={agent?.name}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-[#F2F5FF] text-sm">{agent?.name}</span>
                        </div>
                        <div 
                          className="flex items-center gap-1 text-sm"
                          style={{ color: voteConfig_item.color }}
                        >
                          <Icon className="w-4 h-4" />
                          {voteConfig_item.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Execute Button */}
              {activeDecision.consensus > 70 && (
                <Button className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Executar Ação Recomendada
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-[#A8B2C8] mx-auto mb-4" />
              <p className="text-[#A8B2C8]">
                Selecione um alerta e inicie uma deliberação para ver o resultado
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
