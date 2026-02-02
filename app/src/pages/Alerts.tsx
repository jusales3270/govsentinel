import { useState } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  Info,
  Filter,
  Search,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Clock,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAlertsStore } from '@/store/alertsStore';
import { AlertDetails } from '@/components/alerts/AlertDetails';

const severityConfig = {
  HIGH: { color: '#FF2D2D', bgColor: 'rgba(255, 45, 45, 0.15)', icon: AlertTriangle },
  MEDIUM: { color: '#F59E0B', bgColor: 'rgba(245, 158, 11, 0.15)', icon: AlertCircle },
  LOW: { color: '#3B82F6', bgColor: 'rgba(59, 130, 246, 0.15)', icon: Info },
};

const statusConfig = {
  active: { label: 'Ativo', color: '#FF2D2D' },
  analyzing: { label: 'Em Análise', color: '#F59E0B' },
  resolved: { label: 'Resolvido', color: '#22C55E' },
  dismissed: { label: 'Descartado', color: '#A8B2C8' },
};

export function Alerts() {
  const { getFilteredAlerts, setFilters, filters, resolveAlert, dismissAlert, setSelectedAlert } = useAlertsStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = getFilteredAlerts().filter(alert =>
    alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSeverityFilter = (severity: 'HIGH' | 'MEDIUM' | 'LOW') => {
    const current = filters.severity;
    const updated = current.includes(severity)
      ? current.filter(s => s !== severity)
      : [...current, severity];
    setFilters({ severity: updated });
  };

  const toggleStatusFilter = (status: 'active' | 'analyzing' | 'resolved' | 'dismissed') => {
    const current = filters.status;
    const updated = current.includes(status)
      ? current.filter(s => s !== status)
      : [...current, status];
    setFilters({ status: updated });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Alertas</h1>
          <p className="text-[#A8B2C8] text-sm mt-1">
            {filteredAlerts.length} alertas encontrados
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8B2C8]" />
          <Input
            placeholder="Buscar alertas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF]"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-[#A8B2C8]">
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filtros:</span>
        </div>

        {(['HIGH', 'MEDIUM', 'LOW'] as const).map((severity) => (
          <button
            key={severity}
            onClick={() => toggleSeverityFilter(severity)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filters.severity.includes(severity)
              ? 'bg-[rgba(255,45,45,0.2)] text-[#FF2D2D]'
              : 'bg-[rgba(242,245,255,0.05)] text-[#A8B2C8] hover:bg-[rgba(242,245,255,0.1)]'
              }`}
          >
            {severity}
          </button>
        ))}

        <div className="w-px h-4 bg-[rgba(242,245,255,0.1)]" />

        {(['active', 'analyzing', 'resolved'] as const).map((status) => (
          <button
            key={status}
            onClick={() => toggleStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filters.status.includes(status)
              ? 'bg-[rgba(34,197,94,0.2)] text-[#22C55E]'
              : 'bg-[rgba(242,245,255,0.05)] text-[#A8B2C8] hover:bg-[rgba(242,245,255,0.1)]'
              }`}
          >
            {statusConfig[status].label}
          </button>
        ))}
      </div>

      {/* Alerts Table */}
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(242,245,255,0.08)]">
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Severidade</th>
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Título</th>
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Localização</th>
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Departamento</th>
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Status</th>
                <th className="text-left py-3 px-4 text-[#A8B2C8] text-sm font-medium">Tempo</th>
                <th className="text-right py-3 px-4 text-[#A8B2C8] text-sm font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map((alert) => {
                const config = severityConfig[alert.severity];
                const Icon = config.icon;
                const status = statusConfig[alert.status];

                return (
                  <tr
                    key={alert.id}
                    className="border-b border-[rgba(242,245,255,0.05)] hover:bg-[rgba(242,245,255,0.02)] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div
                        className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-medium"
                        style={{
                          backgroundColor: config.bgColor,
                          color: config.color
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {alert.severity}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-[#F2F5FF] font-medium">{alert.title}</div>
                      <div className="text-[#A8B2C8] text-sm truncate max-w-xs">
                        {alert.description}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#A8B2C8] text-sm">{alert.location}</td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary" className="bg-[rgba(242,245,255,0.05)] text-[#A8B2C8]">
                        {alert.department}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div
                        className="inline-flex items-center gap-1.5 text-sm"
                        style={{ color: status.color }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: status.color }}
                        />
                        {status.label}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#A8B2C8] text-sm">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {alert.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4 text-[#A8B2C8]" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-[#0D1220] border-[rgba(242,245,255,0.08)]"
                        >
                          <DropdownMenuItem
                            onClick={() => setSelectedAlert(alert)}
                            className="text-[#F2F5FF] hover:bg-[rgba(242,245,255,0.05)] cursor-pointer"
                          >
                            Ver detalhes
                          </DropdownMenuItem>
                          {alert.status !== 'resolved' && (
                            <DropdownMenuItem
                              onClick={() => resolveAlert(alert.id, 'Resolvido pelo operador')}
                              className="text-[#22C55E] hover:bg-[rgba(34,197,94,0.1)] cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Resolver
                            </DropdownMenuItem>
                          )}
                          {alert.status !== 'dismissed' && (
                            <DropdownMenuItem
                              onClick={() => dismissAlert(alert.id)}
                              className="text-[#A8B2C8] hover:bg-[rgba(168,178,200,0.1)] cursor-pointer"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Descartar
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredAlerts.length === 0 && (
          <div className="py-12 text-center">
            <AlertCircle className="w-12 h-12 text-[#A8B2C8] mx-auto mb-4" />
            <p className="text-[#A8B2C8]">Nenhum alerta encontrado</p>
          </div>
        )}
      </div>
      <AlertDetails />
    </div>
  );
}
