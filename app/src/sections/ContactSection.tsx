import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Building2, Mail, User, MessageSquare, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection({ onEnter }: { onEnter: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Left text reveal
      gsap.fromTo(leftTextRef.current, 
        { y: 24, opacity: 0 }, 
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: leftTextRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Form card reveal
      gsap.fromTo(formCardRef.current, 
        { x: '6vw', opacity: 0 }, 
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: formCardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      ref={sectionRef} 
      className="section-flowing relative min-h-screen"
    >
      {/* Background Image */}
      <img 
        src="/images/contact_city_night.jpg" 
        alt="City Night" 
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      
      {/* Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Text */}
            <div ref={leftTextRef}>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F2F5FF] mb-6">
                Pronto para operar<br />com antecipação?
              </h2>
              <p className="text-[#A8B2C8] text-lg leading-relaxed mb-8">
                Fale com nossa equipe e veja como implantar o GovSentinel 
                no seu município.
              </p>
              
              <div className="flex items-center gap-4 text-[#A8B2C8] text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span>Resposta em até 24h</span>
              </div>
              <div className="flex items-center gap-4 text-[#A8B2C8] text-sm mt-2">
                <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                <span>Sem compromisso</span>
              </div>

              <Button 
                onClick={onEnter}
                size="lg"
                className="bg-[#FF2D2D] hover:bg-[#E02626] text-white mt-8 px-8"
              >
                Acessar Sistema
                <Send className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Form Card */}
            <div ref={formCardRef}>
              <div className="glass-panel p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[rgba(34,197,94,0.15)] flex items-center justify-center mx-auto mb-6">
                      <Send className="w-8 h-8 text-[#22C55E]" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-[#F2F5FF] mb-4">
                      Solicitação enviada!
                    </h3>
                    <p className="text-[#A8B2C8]">
                      Nossa equipe entrará em contato em até 24h.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-[#A8B2C8] text-sm mb-2 block">
                        <User className="w-4 h-4 inline mr-2" />
                        Nome
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-[rgba(13,18,32,0.6)] border-[rgba(242,245,255,0.1)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50"
                        placeholder="Seu nome completo"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-[#A8B2C8] text-sm mb-2 block">
                        <Mail className="w-4 h-4 inline mr-2" />
                        E-mail corporativo
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-[rgba(13,18,32,0.6)] border-[rgba(242,245,255,0.1)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50"
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="organization" className="text-[#A8B2C8] text-sm mb-2 block">
                        <Building2 className="w-4 h-4 inline mr-2" />
                        Órgão/Secretaria
                      </Label>
                      <Input
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        required
                        className="bg-[rgba(13,18,32,0.6)] border-[rgba(242,245,255,0.1)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50"
                        placeholder="Prefeitura Municipal de..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-[#A8B2C8] text-sm mb-2 block">
                        <MessageSquare className="w-4 h-4 inline mr-2" />
                        Mensagem
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="bg-[rgba(13,18,32,0.6)] border-[rgba(242,245,255,0.1)] text-[#F2F5FF] placeholder:text-[#A8B2C8]/50 resize-none"
                        placeholder="Conte-nos sobre suas necessidades..."
                      />
                    </div>

                    <Button 
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-[#FF2D2D] hover:bg-[#E02626] text-white py-6 text-base font-medium rounded-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Solicitar demonstração
                        </>
                      )}
                    </Button>

                    <p className="text-center text-[#A8B2C8] text-xs">
                      Resposta em até 24h. Sem compromisso.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-[rgba(242,245,255,0.08)] py-8 bg-[#070A12]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#FF2D2D]" />
            <span className="font-heading text-xl font-bold text-[#F2F5FF]">GovSentinel</span>
          </div>
          <div className="text-[#A8B2C8] text-sm">
            © 2026 GovSentinel Cloud Core. Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[#A8B2C8] text-sm hover:text-[#F2F5FF] transition-colors">Privacidade</a>
            <a href="#" className="text-[#A8B2C8] text-sm hover:text-[#F2F5FF] transition-colors">Termos</a>
            <a href="#" className="text-[#A8B2C8] text-sm hover:text-[#F2F5FF] transition-colors">Suporte</a>
          </div>
        </div>
      </div>
    </section>
  );
}
