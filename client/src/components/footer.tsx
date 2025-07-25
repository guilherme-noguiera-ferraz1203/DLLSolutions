import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { SiLinkedin, SiInstagram, SiFacebook, SiWhatsapp } from 'react-icons/si';

export function Footer() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const services = [
    'Suporte Técnico',
    'Infraestrutura',
    'Cloud Solutions',
    'Cibersegurança'
  ];

  const company = [
    'Sobre Nós',
    'Carreiras',
    'Blog',
    'Contato'
  ];

  const socialLinks = [
    { icon: SiLinkedin, href: 'https://linkedin.com/company/dll-solutions', color: 'text-[var(--primary-blue)]' },
    { icon: SiInstagram, href: 'https://instagram.com/dllsolutions', color: 'text-[var(--primary-green)]' },
    { icon: SiFacebook, href: 'https://facebook.com/DLLSolutions', color: 'text-[var(--accent-cyan)]' },
    { icon: SiWhatsapp, href: 'https://wa.me/5511999999999', color: 'text-[var(--primary-green)]' }
  ];

  return (
    <footer ref={ref} className="py-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <motion.div 
          className="grid md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">DLL</span>
              </div>
              <span className="text-xl font-orbitron font-bold gradient-text">DLL Solutions</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Transformando o futuro da tecnologia com soluções inovadoras, seguras e adaptadas às necessidades do seu negócio.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isIntersecting ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <social.icon className={social.color} size={20} />
                </motion.a>
              ))}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">Serviços</h4>
            <ul className="space-y-2 text-gray-300">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-[var(--primary-green)] transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-gray-300">
              {company.map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-[var(--primary-green)] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={isIntersecting ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="text-gray-400 text-sm">
            © 2024 DLL Solutions. Todos os direitos reservados.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-[var(--primary-green)] transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-[var(--primary-green)] transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-[var(--primary-green)] transition-colors">LGPD</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
