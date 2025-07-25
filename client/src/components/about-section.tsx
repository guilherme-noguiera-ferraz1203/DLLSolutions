import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

export function AboutSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const timelineItems = [
    {
      year: '2020',
      title: 'Fundação',
      description: 'A DLL Solutions nasce com o propósito de revolucionar a tecnologia empresarial',
      color: 'text-[var(--primary-blue)]',
      side: 'left'
    },
    {
      year: '2021',
      title: 'Expansão',
      description: 'Crescimento da equipe e ampliação do portfólio de serviços especializados',
      color: 'text-[var(--primary-green)]',
      side: 'right'
    },
    {
      year: '2023',
      title: 'Inovação',
      description: 'Implementação de soluções em nuvem e cibersegurança avançada',
      color: 'text-[var(--accent-cyan)]',
      side: 'left'
    },
    {
      year: '2024',
      title: 'Futuro',
      description: 'Liderança em transformação digital e IA para empresas modernas',
      color: 'text-[var(--accent-neon)]',
      side: 'right'
    }
  ];

  const stats = [
    { value: '100+', label: 'Clientes Atendidos' },
    { value: '24/7', label: 'Suporte Disponível' },
    { value: '99.9%', label: 'Uptime Garantido' },
    { value: '4', label: 'Anos de Experiência' }
  ];

  return (
    <section id="about" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-orbitron font-bold mb-6 gradient-text">Nossa História</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Conheça a jornada da DLL Solutions e como revolucionamos a forma como empresas utilizam a tecnologia
          </p>
        </motion.div>
        
        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[var(--primary-blue)] to-[var(--primary-green)]"></div>
          
          {timelineItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative flex items-center mb-12"
              initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
              animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {item.side === 'left' ? (
                <>
                  <div className="w-1/2 pr-8 text-right">
                    <motion.div 
                      className="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      <h3 className={`text-2xl font-bold mb-2 ${item.color}`}>{item.title}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </motion.div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] rounded-full"></div>
                  <div className="w-1/2 pl-8">
                    <div className="text-xl font-semibold text-[var(--primary-green)]">{item.year}</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-1/2 pr-8 text-right">
                    <div className="text-xl font-semibold text-[var(--primary-green)]">{item.year}</div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] rounded-full"></div>
                  <div className="w-1/2 pl-8">
                    <motion.div 
                      className="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      <h3 className={`text-2xl font-bold mb-2 ${item.color}`}>{item.title}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </motion.div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
        
        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
            >
              <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
