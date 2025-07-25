import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertContactMessageSchema, type InsertContactMessage } from '@shared/schema';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { MessageSquare, Phone, Zap, Send } from 'lucide-react';
import { SiWhatsapp, SiLinkedin, SiInstagram, SiFacebook } from 'react-icons/si';

export function ContactSection() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: ''
    }
  });

  const submitMessage = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: 'Sucesso!',
        description: data.message,
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/contact'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Erro',
        description: error.message || 'Erro ao enviar mensagem. Tente novamente.',
        variant: 'destructive',
      });
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    submitMessage.mutate(data);
  };

  const socialMedia = [
    {
      icon: SiWhatsapp,
      name: 'WhatsApp',
      value: '+55 (11) 9 9999-9999',
      gradient: 'from-[var(--primary-blue)] to-[var(--primary-green)]',
      href: 'https://wa.me/5511999999999'
    },
    {
      icon: SiLinkedin,
      name: 'LinkedIn',
      value: '/company/dll-solutions',
      gradient: 'from-[var(--primary-green)] to-[var(--accent-cyan)]',
      href: 'https://linkedin.com/company/dll-solutions'
    },
    {
      icon: SiInstagram,
      name: 'Instagram',
      value: '@dllsolutions',
      gradient: 'from-[var(--accent-cyan)] to-[var(--primary-blue)]',
      href: 'https://instagram.com/dllsolutions'
    },
    {
      icon: SiFacebook,
      name: 'Facebook',
      value: '/DLLSolutions',
      gradient: 'from-[var(--primary-blue)] to-[var(--accent-neon)]',
      href: 'https://facebook.com/DLLSolutions'
    }
  ];

  return (
    <section id="contact" ref={ref} className="py-20 relative">
      {/* Modern office background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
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
          <h2 className="text-5xl font-orbitron font-bold mb-6 gradient-text">Entre em Contato</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Estamos a um clique de resolver seu problema de TI. Entre em contato conosco!
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <motion.div 
              className="glass-effect p-8 rounded-3xl"
              initial={{ opacity: 0, x: -50 }}
              animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-6 gradient-text">Conecte-se Conosco</h3>
              <div className="space-y-6">
                {socialMedia.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${social.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <social.icon className="text-white text-xl" />
                    </div>
                    <div>
                      <div className="font-semibold text-white group-hover:text-[var(--primary-green)] transition-colors">{social.name}</div>
                      <div className="text-gray-300">{social.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
            
            {/* Call to Action */}
            <motion.div 
              className="glass-effect p-8 rounded-3xl text-center"
              initial={{ opacity: 0, x: -50 }}
              animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Zap className="text-6xl gradient-text mb-4 mx-auto" />
              <h4 className="text-2xl font-bold mb-4 text-white">Estamos a um clique de resolver seu problema de TI</h4>
              <p className="text-gray-300 mb-6">Nossa equipe está pronta para transformar sua infraestrutura tecnológica</p>
              <Button className="px-8 py-4 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] text-white font-semibold rounded-full hover:scale-105 transition-all duration-300">
                <Phone className="mr-2" size={20} />
                Ligar Agora
              </Button>
            </motion.div>
          </div>
          
          {/* Contact Form */}
          <motion.div 
            className="glass-effect p-8 rounded-3xl"
            initial={{ opacity: 0, x: 50 }}
            animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Nome Completo</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Seu nome completo"
                          className="glass-effect text-white placeholder-gray-400 border-white/20 focus:border-[var(--primary-green)]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">E-mail</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          placeholder="seu@email.com"
                          className="glass-effect text-white placeholder-gray-400 border-white/20 focus:border-[var(--primary-green)]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Telefone</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="tel"
                          placeholder="(11) 9 9999-9999"
                          className="glass-effect text-white placeholder-gray-400 border-white/20 focus:border-[var(--primary-green)]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Mensagem</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          rows={4}
                          placeholder="Descreva seu projeto ou necessidade..."
                          className="glass-effect text-white placeholder-gray-400 border-white/20 focus:border-[var(--primary-green)] resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-start space-x-3">
                  <Checkbox className="mt-1 data-[state=checked]:bg-[var(--primary-green)] data-[state=checked]:border-[var(--primary-green)]" />
                  <label className="text-sm text-gray-300">
                    Concordo com a <a href="#" className="text-[var(--primary-green)] hover:underline">Política de Privacidade</a> e autorizo o uso dos meus dados conforme a LGPD
                  </label>
                </div>
                
                <Button 
                  type="submit" 
                  disabled={submitMessage.isPending}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)] text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  {submitMessage.isPending ? (
                    <>
                      <MessageSquare className="mr-2 animate-spin" size={20} />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
