import { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Database, 
  Webhook, 
  Key,
  Save,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useAuthStore } from '@/store/authStore';

export function Settings() {
  const { user } = useAuthStore();
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'security', label: 'Segurança', icon: Shield },
    { id: 'api', label: 'API & Webhooks', icon: Database },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Configurações</h1>
        <p className="text-[#A8B2C8] text-sm mt-1">
          Gerencie suas preferências e integrações
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[rgba(255,45,45,0.15)] text-[#FF2D2D]'
                    : 'text-[#A8B2C8] hover:bg-[rgba(242,245,255,0.05)] hover:text-[#F2F5FF]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 glass-panel p-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Informações do Perfil
              </h2>
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={user?.avatar} 
                  alt={user?.name}
                  className="w-20 h-20 rounded-full bg-[rgba(242,245,255,0.1)]"
                />
                <div>
                  <div className="text-[#F2F5FF] font-medium">{user?.name}</div>
                  <div className="text-[#A8B2C8] text-sm">{user?.email}</div>
                  <div className="text-[#A8B2C8] text-xs capitalize mt-1">
                    {user?.role}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#A8B2C8]">Nome</Label>
                  <Input 
                    defaultValue={user?.name}
                    className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  />
                </div>
                <div>
                  <Label className="text-[#A8B2C8]">E-mail</Label>
                  <Input 
                    defaultValue={user?.email}
                    disabled
                    className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#A8B2C8]"
                  />
                </div>
              </div>

              <div>
                <Label className="text-[#A8B2C8]">Organização</Label>
                <Input 
                  defaultValue="Prefeitura Municipal"
                  className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                />
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Preferências de Notificação
              </h2>
              
              <div className="space-y-4">
                {[
                  { id: 'critical', label: 'Alertas Críticos', description: 'Notificar quando houver alertas de alta severidade' },
                  { id: 'resolved', label: 'Alertas Resolvidos', description: 'Receber notificação quando um alerta for resolvido' },
                  { id: 'council', label: 'Decisões do Conselho', description: 'Notificar quando o conselho de agentes tomar uma decisão' },
                  { id: 'budget', label: 'Limite Orçamentário', description: 'Alertar quando o consumo ultrapassar 80% do orçado' },
                  { id: 'daily', label: 'Resumo Diário', description: 'Receber um resumo diário das atividades' },
                ].map((item) => (
                  <div 
                    key={item.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-[rgba(242,245,255,0.03)]"
                  >
                    <div>
                      <div className="text-[#F2F5FF] font-medium">{item.label}</div>
                      <div className="text-[#A8B2C8] text-sm">{item.description}</div>
                    </div>
                    <Switch defaultChecked={item.id === 'critical'} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Segurança da Conta
              </h2>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-[#A8B2C8]">Senha Atual</Label>
                  <Input 
                    type="password"
                    placeholder="••••••"
                    className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  />
                </div>
                <div>
                  <Label className="text-[#A8B2C8]">Nova Senha</Label>
                  <Input 
                    type="password"
                    placeholder="••••••"
                    className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  />
                </div>
                <div>
                  <Label className="text-[#A8B2C8]">Confirmar Nova Senha</Label>
                  <Input 
                    type="password"
                    placeholder="••••••"
                    className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(242,245,255,0.08)]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#F2F5FF] font-medium">Autenticação de Dois Fatores</div>
                    <div className="text-[#A8B2C8] text-sm">Adicione uma camada extra de segurança</div>
                  </div>
                  <Button variant="outline" className="border-[rgba(242,245,255,0.2)] text-[#F2F5FF]">
                    Configurar
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                API & Webhooks
              </h2>
              
              <div className="glass-panel-sm p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Key className="w-5 h-5 text-[#A8B2C8]" />
                  <div>
                    <div className="text-[#F2F5FF] font-medium">Chave de API</div>
                    <div className="text-[#A8B2C8] text-sm">Use esta chave para autenticar suas requisições</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Input 
                    value="gs_live_xxxxxxxxxxxxxxxxxxxxxxxx"
                    readOnly
                    className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF] font-mono"
                  />
                  <Button variant="outline" className="border-[rgba(242,245,255,0.2)] text-[#F2F5FF]">
                    Copiar
                  </Button>
                </div>
              </div>

              <div className="glass-panel-sm p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Webhook className="w-5 h-5 text-[#A8B2C8]" />
                  <div>
                    <div className="text-[#F2F5FF] font-medium">Webhook URL</div>
                    <div className="text-[#A8B2C8] text-sm">Receba notificações em tempo real</div>
                  </div>
                </div>
                <Input 
                  placeholder="https://seu-sistema.com/webhook"
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                />
              </div>

              <div className="space-y-3">
                <div className="text-[#F2F5FF] font-medium">Eventos do Webhook</div>
                {[
                  { id: 'alert.created', label: 'Alerta Criado' },
                  { id: 'alert.resolved', label: 'Alerta Resolvido' },
                  { id: 'council.decision', label: 'Decisão do Conselho' },
                ].map((event) => (
                  <div key={event.id} className="flex items-center gap-2">
                    <Switch defaultChecked />
                    <span className="text-[#A8B2C8] text-sm">{event.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="pt-6 border-t border-[rgba(242,245,255,0.08)]">
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-[#FF2D2D] hover:bg-[#E02626] text-white"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Alterações
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
