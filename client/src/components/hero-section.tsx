import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { ParticlesBackground } from './particles-background';
import { Shield, Cloud, Server, ChevronDown, Rocket, Play } from 'lucide-react';

export function HeroSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      id="home" 
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Particles Background */}
      <ParticlesBackground />
      
      {/* Hexagonal pattern background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 flex justify-center">
            <motion.div 
              className="w-32 h-32 relative animate-pulse-glow rounded-2xl glass-effect p-6"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-full h-full bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] rounded-lg flex items-center justify-center">
                <span className="text-white font-orbitron font-bold text-3xl">DLL</span>
              </div>
            </motion.div>
          </div>
          
          <motion.h1 
            className="text-6xl md:text-8xl font-orbitron font-black mb-6 gradient-text leading-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isIntersecting ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            DLL SOLUTIONS
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transformando o futuro da tecnologia com soluções inovadoras, seguras e adaptadas às necessidades do seu negócio
          </motion.p>
          
          <motion.div 
            className="flex flex-col md:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button 
              className="px-8 py-4 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('services')}
            >
              <Rocket size={20} />
              Conheça Nossos Serviços
            </motion.button>
            <motion.button 
              className="px-8 py-4 glass-effect text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={20} />
              Assista Nossa Apresentação
            </motion.button>
          </motion.div>
        </motion.div>
        
        {/* Floating elements */}
        <motion.div 
          className="absolute top-20 left-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <div className="w-16 h-16 glass-effect rounded-full flex items-center justify-center">
            <Shield className="text-2xl text-[var(--primary-green)]" />
          </div>
        </motion.div>
        
        <motion.div 
          className="absolute top-40 right-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        >
          <div className="w-20 h-20 glass-effect rounded-full flex items-center justify-center">
            <Cloud className="text-3xl text-[var(--primary-blue)]" />
          </div>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-40 left-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        >
          <div className="w-12 h-12 glass-effect rounded-full flex items-center justify-center">
            <Server className="text-lg text-[var(--accent-cyan)]" />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-2xl text-[var(--primary-green)]" />
      </motion.div>
    </section>
  );
}
