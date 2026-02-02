import { 
  AlertTriangle, 
  Activity, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { useAlertsStore } from '@/store/alertsStore';
import { useTelemetryStore } from '@/store/telemetryStore';
import { cn } from '@/lib/utils';

const severityColors = {
  HIGH: '#FF2D2D',
  MEDIUM: '#F59E0B',
  LOW: '#3B82F6',
};

export function Dashboard() {
  const { metrics, getFilteredAlerts } = useAlertsStore();
  const { data: telemetryData, status } = useTelemetryStore();

  const recentAlerts = getFilteredAlerts().slice(0, 5);

  const statCards = [
    {
      title: 'Alertas Críticos',
      value: metrics.criticalAlerts,
      icon: AlertTriangle,
      color: '#FF2D2D',
      trend: '+2',
      trendUp: true,
    },
    {
      title: 'Em Análise',
      value: metrics.inAnalysis,
      icon: Activity,
      color: '#F59E0B',
      trend: '-1',
      trendUp: false,
    },
    {
      title: 'Resolvidos (24h)',
      value: metrics.resolved24h,
      icon: CheckCircle2,
      color: '#22C55E',
      trend: '+5',
      trendUp: true,
    },
    {
      title: 'Tempo Médio',
      value: `${metrics.avgResponseTime}min`,
      icon: Clock,
      color: '#3B82F6',
      trend: '-0.5',
      trendUp: false,
    },
  ];

  const departmentData = [
    { name: 'Defesa Civil', value: 12, color: '#FF2D2D' },
    { name: 'Trânsito', value: 8, color: '#F59E0B' },
    { name: 'Obras', value: 6, color: '#3B82F6' },
    { name: 'Saúde', value: 4, color: '#22C55E' },
    { name: 'Meio Ambiente', value: 3, color: '#A8B2C8' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Dashboard</h1>
        <p className="text-[#A8B2C8] text-sm mt-1">
          Visão geral do sistema em tempo real
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="glass-panel p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#A8B2C8] text-sm">{card.title}</p>
                  <p className="font-heading text-3xl font-bold text-[#F2F5FF] mt-2">
                    {card.value}
                  </p>
                </div>
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${card.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {card.trendUp ? (
                  <ArrowUpRight className="w-4 h-4 text-[#22C55E]" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-[#3B82F6]" />
                )}
                <span className={cn(
                  "text-sm",
                  card.trendUp ? "text-[#22C55E]" : "text-[#3B82F6]"
                )}>
                  {card.trend} vs ontem
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Telemetry Chart */}
        <div className="lg:col-span-2 glass-panel p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#F2F5FF]">
                Volume de Eventos (24h)
              </h3>
              <p className="text-[#A8B2C8] text-sm">
                Média de latência: {status.averageLatency}ms
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[#A8B2C8] text-sm">Online</span>
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={telemetryData}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF2D2D" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF2D2D" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,245,255,0.05)" />
                <XAxis 
                  dataKey="time" 
                  stroke="#A8B2C8" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#A8B2C8" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 18, 32, 0.95)',
                    border: '1px solid rgba(242, 245, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#F2F5FF'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="events" 
                  stroke="#FF2D2D" 
                  strokeWidth={2}
                  fill="url(#colorEvents)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="glass-panel p-5">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
            Por Departamento
          </h3>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,245,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="#A8B2C8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#A8B2C8" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={90}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 18, 32, 0.95)',
                    border: '1px solid rgba(242, 245, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#F2F5FF'
                  }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="glass-panel p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF]">
            Alertas Recentes
          </h3>
          <a href="/alerts" className="text-[#FF2D2D] text-sm hover:underline">
            Ver todos
          </a>
        </div>
        
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <div 
              key={alert.id}
              className="flex items-center gap-4 p-3 rounded-xl bg-[rgba(242,245,255,0.03)] hover:bg-[rgba(242,245,255,0.05)] transition-colors cursor-pointer"
            >
              <div 
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: severityColors[alert.severity] }}
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span 
                    className="text-xs font-medium px-2 py-0.5 rounded"
                    style={{ 
                      backgroundColor: `${severityColors[alert.severity]}20`,
                      color: severityColors[alert.severity]
                    }}
                  >
                    {alert.severity}
                  </span>
                  <span className="text-[#F2F5FF] font-medium truncate">
                    {alert.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-1 text-sm text-[#A8B2C8]">
                  <span>{alert.location}</span>
                  <span>•</span>
                  <span>{alert.department}</span>
                  <span>•</span>
                  <span>{alert.timestamp.toLocaleTimeString('pt-BR')}</span>
                </div>
              </div>
              
              <div 
                className="w-2 h-2 rounded-full"
                style={{ 
                  backgroundColor: alert.status === 'active' ? '#FF2D2D' : 
                                  alert.status === 'analyzing' ? '#F59E0B' : '#22C55E'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
