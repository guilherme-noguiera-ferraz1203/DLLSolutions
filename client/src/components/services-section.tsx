import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Headphones, Network, Server, Cloud, Shield, Database, ArrowRight } from 'lucide-react';

export function ServicesSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const services = [
    {
      icon: Headphones,
      title: 'Suporte Técnico',
      description: 'Suporte especializado 24/7 para resolver qualquer problema técnico com agilidade e eficiência',
      gradient: 'from-[var(--primary-blue)] to-[var(--primary-green)]'
    },
    {
      icon: Network,
      title: 'Infraestrutura de Redes',
      description: 'Projeto, implementação e manutenção de redes robustas e seguras para sua empresa',
      gradient: 'from-[var(--primary-green)] to-[var(--accent-cyan)]'
    },
    {
      icon: Server,
      title: 'Servidores & Virtualização',
      description: 'Soluções avançadas de servidores e virtualização para otimizar recursos e performance',
      gradient: 'from-[var(--accent-cyan)] to-[var(--primary-blue)]'
    },
    {
      icon: Cloud,
      title: 'Soluções em Nuvem',
      description: 'Migração e gestão de ambientes cloud para escalabilidade e flexibilidade total',
      gradient: 'from-[var(--primary-green)] to-[var(--accent-neon)]'
    },
    {
      icon: Shield,
      title: 'Cibersegurança',
      description: 'Proteção avançada contra ameaças digitais com monitoramento 24/7 e resposta rápida',
      gradient: 'from-[var(--accent-neon)] to-[var(--primary-blue)]'
    },
    {
      icon: Database,
      title: 'Backup Gerenciado',
      description: 'Soluções completas de backup automático e recuperação de desastres para seus dados críticos',
      gradient: 'from-[var(--primary-blue)] to-[var(--primary-green)]'
    }
  ];

  return (
    <section id="services" ref={ref} className="py-20 relative">
      {/* Modern server room background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-orbitron font-bold mb-6 gradient-text">Nossos Serviços</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluções completas de TI projetadas para impulsionar o crescimento do seu negócio
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-3xl hover:scale-105 transition-all duration-500 group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center mb-6">
                <motion.div 
                  className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center group-hover:animate-pulse`}
                  whileHover={{ scale: 1.1 }}
                >
                  <service.icon className="text-3xl text-white" size={32} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[var(--primary-green)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300">{service.description}</p>
              </div>
              <div className="border-t border-white/20 pt-4">
                <button className="w-full py-2 text-[var(--primary-green)] hover:text-white transition-colors flex items-center justify-center gap-2 group">
                  Saiba Mais 
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
