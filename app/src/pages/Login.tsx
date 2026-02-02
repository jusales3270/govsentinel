import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/authStore';

export function Login() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(email, password);
    
    if (success) {
      navigate('/');
    } else {
      setError('Credenciais inválidas. Tente: admin@govsentinel.io / 123456');
    }
  };

  return (
    <div className="min-h-screen bg-[#070A12] flex items-center justify-center p-4">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 99px, rgba(242,245,255,0.1) 99px, rgba(242,245,255,0.1) 100px),
              repeating-linear-gradient(90deg, transparent, transparent 99px, rgba(242,245,255,0.1) 99px, rgba(242,245,255,0.1) 100px)
            `,
          }}
        />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div className="glass-panel p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-[#FF2D2D] flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#F2F5FF]">
              GovSentinel
            </h1>
            <p className="text-[#A8B2C8] text-sm mt-1">
              Cloud Core - Sistema de Inteligência Municipal
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-[#A8B2C8]">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="mt-2 bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-[#A8B2C8]">Senha</Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="bg-[rgba(242,245,255,0.03)] border-[rgba(242,245,255,0.08)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A8B2C8] hover:text-[#F2F5FF]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-[rgba(255,45,45,0.1)] border border-[rgba(255,45,45,0.2)] text-[#FF2D2D] text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FF2D2D] hover:bg-[#E02626] text-white py-6"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 rounded-lg bg-[rgba(242,245,255,0.03)] border border-[rgba(242,245,255,0.08)]">
            <p className="text-[#A8B2C8] text-xs mb-2">Credenciais de demonstração:</p>
            <div className="space-y-1 text-xs">
              <p className="text-[#F2F5FF]"><span className="text-[#A8B2C8]">Admin:</span> admin@govsentinel.io / 123456</p>
              <p className="text-[#F2F5FF]"><span className="text-[#A8B2C8]">Operador:</span> operador@govsentinel.io / 123456</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[#A8B2C8] text-xs mt-6">
          © 2026 GovSentinel Cloud Core. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
