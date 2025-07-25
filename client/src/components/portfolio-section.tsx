import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Building, Factory, Hospital, Store, GraduationCap, Settings, Star, User } from 'lucide-react';

export function PortfolioSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const clients = [
    { icon: Building, name: 'Cliente A', color: 'text-[var(--primary-green)]' },
    { icon: Factory, name: 'Cliente B', color: 'text-[var(--primary-blue)]' },
    { icon: Hospital, name: 'Cliente C', color: 'text-[var(--accent-cyan)]' },
    { icon: Store, name: 'Cliente D', color: 'text-[var(--primary-green)]' },
    { icon: GraduationCap, name: 'Cliente E', color: 'text-[var(--primary-blue)]' },
    { icon: Settings, name: 'Cliente F', color: 'text-[var(--accent-neon)]' }
  ];

  const testimonials = [
    {
      name: 'João Silva',
      role: 'CEO, TechCorp',
      avatar: User,
      content: 'A DLL Solutions transformou nossa infraestrutura de TI. O suporte é excepcional e a segurança dos nossos dados nunca foi tão robusta.',
      gradient: 'from-[var(--primary-blue)] to-[var(--primary-green)]'
    },
    {
      name: 'Maria Santos',
      role: 'CTO, InnovaCorp',
      avatar: User,
      content: 'Profissionais altamente qualificados e soluções inovadoras. A migração para a nuvem foi perfeita e trouxe economia significativa.',
      gradient: 'from-[var(--primary-green)] to-[var(--accent-cyan)]'
    }
  ];

  return (
    <section id="portfolio" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-orbitron font-bold mb-6 gradient-text">Nossos Clientes</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Empresas que confiam na DLL Solutions para transformar sua infraestrutura de TI
          </p>
        </motion.div>
        
        {/* Clients Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-2xl hover:scale-110 transition-all duration-300 cursor-pointer group"
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isIntersecting ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            >
              <div className="text-center">
                <client.icon className={`text-3xl text-gray-400 group-hover:${client.color} transition-colors mx-auto`} />
                <div className="text-sm mt-2 text-gray-400 group-hover:text-white transition-colors">
                  {client.name}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <motion.h3 
            className="text-3xl font-bold text-center mb-12 gradient-text"
            initial={{ opacity: 0, y: 30 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            O que nossos clientes dizem
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="glass-effect p-8 rounded-3xl hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center mr-4`}>
                    <testimonial.avatar className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">{testimonial.content}</p>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
