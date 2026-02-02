import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { Twitter, Instagram, Facebook, Phone, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useSentimentStore } from '@/store/sentimentStore';

const platformIcons = {
  twitter: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  phone: Phone,
};

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

const trendColors = {
  up: '#22C55E',
  down: '#FF2D2D',
  stable: '#A8B2C8',
};

// Mock trend data
const trendData = [
  { time: '00:00', positive: 30, neutral: 45, negative: 25 },
  { time: '04:00', positive: 32, neutral: 43, negative: 25 },
  { time: '08:00', positive: 35, neutral: 40, negative: 25 },
  { time: '12:00', positive: 34, neutral: 41, negative: 25 },
  { time: '16:00', positive: 33, neutral: 42, negative: 25 },
  { time: '20:00', positive: 34, neutral: 41, negative: 25 },
];

export function Sentiment() {
  const { sentiment, channels } = useSentimentStore();

  const sentimentData = [
    { name: 'Positivo', value: sentiment.positive, color: '#22C55E' },
    { name: 'Neutro', value: sentiment.neutral, color: '#A8B2C8' },
    { name: 'Negativo', value: sentiment.negative, color: '#FF2D2D' },
  ];

  const TrendIcon = trendIcons[sentiment.trend];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">Cidadão Observatório</h1>
          <p className="text-[#A8B2C8] text-sm mt-1">
            Monitoramento de sentimento social em tempo real
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <TrendIcon className="w-5 h-5" style={{ color: trendColors[sentiment.trend] }} />
          <span className="text-[#A8B2C8] text-sm capitalize">
            Tendência: {sentiment.trend === 'up' ? 'Positiva' : sentiment.trend === 'down' ? 'Negativa' : 'Estável'}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 text-center">
          <div className="font-heading text-3xl font-bold text-[#22C55E]">
            {sentiment.positive.toFixed(0)}%
          </div>
          <div className="text-[#A8B2C8] text-sm mt-1">Positivo</div>
        </div>
        
        <div className="glass-panel p-5 text-center">
          <div className="font-heading text-3xl font-bold text-[#A8B2C8]">
            {sentiment.neutral.toFixed(0)}%
          </div>
          <div className="text-[#A8B2C8] text-sm mt-1">Neutro</div>
        </div>
        
        <div className="glass-panel p-5 text-center">
          <div className="font-heading text-3xl font-bold text-[#FF2D2D]">
            {sentiment.negative.toFixed(0)}%
          </div>
          <div className="text-[#A8B2C8] text-sm mt-1">Negativo</div>
        </div>
        
        <div className="glass-panel p-5 text-center">
          <div className="font-heading text-3xl font-bold text-[#F2F5FF]">
            {sentiment.totalMentions.toLocaleString()}
          </div>
          <div className="text-[#A8B2C8] text-sm mt-1">Menções Totais</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Chart */}
        <div className="glass-panel p-5">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
            Distribuição de Sentimento
          </h3>
          
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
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
                  formatter={(value: number) => [`${value.toFixed(1)}%`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mt-4">
            {sentimentData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[#F2F5FF] text-sm">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trend Chart */}
        <div className="lg:col-span-2 glass-panel p-5">
          <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
            Evolução do Sentimento (24h)
          </h3>
          
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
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
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(13, 18, 32, 0.95)',
                    border: '1px solid rgba(242, 245, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#F2F5FF'
                  }}
                  formatter={(value: number) => [`${value}%`, '']}
                />
                <Line 
                  type="monotone" 
                  dataKey="positive" 
                  stroke="#22C55E" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="neutral" 
                  stroke="#A8B2C8" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="negative" 
                  stroke="#FF2D2D" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 rounded-full bg-[#22C55E]" />
              <span className="text-[#F2F5FF] text-sm">Positivo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 rounded-full bg-[#A8B2C8]" />
              <span className="text-[#F2F5FF] text-sm">Neutro</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 rounded-full bg-[#FF2D2D]" />
              <span className="text-[#F2F5FF] text-sm">Negativo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Channels */}
      <div className="glass-panel p-5">
        <h3 className="font-heading text-lg font-semibold text-[#F2F5FF] mb-4">
          Canais Monitorados
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {channels.map((channel) => {
            const Icon = platformIcons[channel.platform];
            
            return (
              <div 
                key={channel.id}
                className="glass-panel-sm p-4 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(59,130,246,0.15)] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                
                <div className="flex-1">
                  <div className="text-[#F2F5FF] font-medium">{channel.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div 
                      className={`w-2 h-2 rounded-full ${
                        channel.status === 'active' ? 'bg-[#22C55E]' : 
                        channel.status === 'error' ? 'bg-[#FF2D2D]' : 'bg-[#A8B2C8]'
                      }`} 
                    />
                    <span className="text-[#A8B2C8] text-xs capitalize">
                      {channel.status === 'active' ? 'Ativo' : 
                       channel.status === 'error' ? 'Erro' : 'Inativo'}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-heading text-xl font-bold text-[#F2F5FF]">
                    {channel.mentionCount.toLocaleString()}
                  </div>
                  <div className="text-[#A8B2C8] text-xs">menções</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
