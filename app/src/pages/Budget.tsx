import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { TrendingDown, TrendingUp, Shield, DollarSign } from 'lucide-react';
import { useBudgetStore } from '@/store/budgetStore';

export function Budget() {
  const { data } = useBudgetStore();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      notation: 'compact',
    }).format(value);
  };

  const barData = [
    { name: 'Orçado', value: data.totalAllocated, color: '#22C55E' },
    { name: 'Consumido', value: data.totalConsumed, color: '#F59E0B' },
    { name: 'Projetado', value: data.totalProjected, color: '#3B82F6' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Budget Analytics</h1>
        <p className="text-[#A8B2C8] text-sm mt-1">
          Análise financeira e impacto orçamentário
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-[#A8B2C8] text-sm">Orçado</p>
              <p className="font-heading text-xl font-bold text-[#F2F5FF]">
                {formatCurrency(data.totalAllocated)}
              </p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[rgba(245,158,11,0.15)] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div>
              <p className="text-[#A8B2C8] text-sm">Consumido</p>
              <p className="font-heading text-xl font-bold text-[#F2F5FF]">
                {formatCurrency(data.totalConsumed)}
              </p>
            </div>
          </div>
          <div className="text-[#A8B2C8] text-xs">
            {((data.totalConsumed / data.totalAllocated) * 100).toFixed(1)}% do orçado
          </div>
        </div>

        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[rgba(34,197,94,0.15)] flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-[#A8B2C8] text-sm">Economia Estimada</p>
              <p className="font-heading text-xl font-bold text-[#22C55E]">
                {formatCurrency(data.estimatedSavings)}
              </p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <p className="text-[#A8B2C8] text-sm">Incidentes Evitados</p>
              <p className="font-heading text-xl font-bold text-[#3B82F6]">
                {data.avoidedIncidents}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <div className="glass-panel p-5">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
            Distribuição por Categoria
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="consumed"
                >
                  {data.categories.map((entry, index) => (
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
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {data.categories.map((cat) => (
              <div key={cat.id} className="text-center">
                <div 
                  className="w-3 h-3 rounded-full mx-auto mb-1"
                  style={{ backgroundColor: cat.color }}
                />
                <div className="text-[#F2F5FF] text-sm">{cat.name}</div>
                <div className="text-[#A8B2C8] text-xs">{formatCurrency(cat.consumed)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="glass-panel p-5">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
            Execução Orçamentária
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,245,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#A8B2C8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#A8B2C8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 18, 32, 0.95)',
                    border: '1px solid rgba(242, 245, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#F2F5FF'
                  }}
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Details */}
      <div className="glass-panel p-5">
        <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
          Detalhamento por Categoria
        </h3>
        
        <div className="space-y-4">
          {data.categories.map((cat) => {
            const consumedPercent = (cat.consumed / cat.allocated) * 100;
            
            return (
              <div key={cat.id} className="p-4 rounded-lg bg-[rgba(242,245,255,0.03)]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-[#F2F5FF] font-medium">{cat.name}</span>
                  </div>
                  <span className="text-[#A8B2C8] text-sm">
                    {consumedPercent.toFixed(1)}% utilizado
                  </span>
                </div>
                
                <div className="h-2 rounded-full bg-[rgba(242,245,255,0.1)] overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all"
                    style={{ 
                      width: `${Math.min(consumedPercent, 100)}%`,
                      backgroundColor: cat.color 
                    }}
                  />
                </div>
                
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-[#A8B2C8]">
                    Orçado: {formatCurrency(cat.allocated)}
                  </span>
                  <span className="text-[#F2F5FF]">
                    Consumido: {formatCurrency(cat.consumed)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
