import { Bell, Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAlertsStore } from '@/store/alertsStore';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const { metrics, addAlert } = useAlertsStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAlert, setNewAlert] = useState<{
    title: string;
    description: string;
    severity: 'HIGH' | 'MEDIUM' | 'LOW';
    location: string;
    department: string;
  }>({
    title: '',
    description: '',
    severity: 'MEDIUM',
    location: '',
    department: '',
  });

  const handleCreateAlert = () => {
    addAlert({
      ...newAlert,
      status: 'active',
    });
    setIsDialogOpen(false);
    setNewAlert({
      title: '',
      description: '',
      severity: 'MEDIUM',
      location: '',
      department: '',
    });
  };

  const unreadCount = metrics.criticalAlerts + metrics.mediumAlerts;

  return (
    <header 
      className="fixed top-0 right-0 h-16 bg-[#070A12] border-b border-[rgba(242,245,255,0.08)] z-40 flex items-center justify-between px-6 transition-all duration-300"
      style={{ left: sidebarCollapsed ? '64px' : '256px' }}
    >
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8B2C8]" />
          <Input 
            placeholder="Buscar alertas, eventos..."
            className="pl-10 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* New Alert Button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#FF2D2D] hover:bg-[#E02626] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Novo Alerta
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0D1220] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]">
            <DialogHeader>
              <DialogTitle>Criar Novo Alerta</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="text-[#A8B2C8]">Título</Label>
                <Input 
                  value={newAlert.title}
                  onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  placeholder="Descreva o alerta"
                />
              </div>
              <div>
                <Label className="text-[#A8B2C8]">Descrição</Label>
                <Input 
                  value={newAlert.description}
                  onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })}
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  placeholder="Detalhes adicionais"
                />
              </div>
              <div>
                <Label className="text-[#A8B2C8]">Severidade</Label>
                <Select 
                  value={newAlert.severity} 
                  onValueChange={(v) => setNewAlert({ ...newAlert, severity: v as 'HIGH' | 'MEDIUM' | 'LOW' })}
                >
                  <SelectTrigger className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0D1220] border-[rgba(242,245,255,0.08)]">
                    <SelectItem value="HIGH">Alta</SelectItem>
                    <SelectItem value="MEDIUM">Média</SelectItem>
                    <SelectItem value="LOW">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-[#A8B2C8]">Localização</Label>
                <Input 
                  value={newAlert.location}
                  onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })}
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  placeholder="Endereço ou região"
                />
              </div>
              <div>
                <Label className="text-[#A8B2C8]">Departamento</Label>
                <Input 
                  value={newAlert.department}
                  onChange={(e) => setNewAlert({ ...newAlert, department: e.target.value })}
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
                  placeholder="Ex: Defesa Civil"
                />
              </div>
              <Button onClick={handleCreateAlert} className="w-full bg-[#FF2D2D] hover:bg-[#E02626]">
                Criar Alerta
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-[rgba(242,245,255,0.05)] transition-colors">
          <Bell className="w-5 h-5 text-[#A8B2C8]" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#FF2D2D] rounded-full text-[10px] text-white flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
