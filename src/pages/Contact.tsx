import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.message) {
      toast.error("Por favor, preencha seu nome e mensagem");
      return;
    }

    // Create WhatsApp message
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.%0A%0A${formData.message}%0A%0AEmail: ${formData.email}%0ATelefone: ${formData.phone}`;
    const whatsappUrl = `https://wa.me/5511999999999?text=${whatsappMessage}`;
    
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecionando para o WhatsApp...");
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-mint/50 via-primary/20 to-sky/50 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 right-10 text-9xl opacity-10"
        >
          💬
        </motion.div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h1
              className="text-5xl font-bold mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Entre em Contato
            </motion.h1>
            <p className="text-xl text-foreground/80">
              Estamos prontos para tornar seu evento ainda mais doce!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <motion.h2
                  className="text-3xl font-bold mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  Fale Conosco
                </motion.h2>
                <p className="text-foreground/80 mb-8">
                  Preencha o formulário ou entre em contato diretamente pelo WhatsApp!
                </p>
              </div>

              <div className="space-y-4">
                <motion.a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-4 p-4 bg-mint/50 rounded-2xl hover:bg-mint transition-all shadow-md hover:shadow-xl border-2 border-mint/30"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <MessageCircle className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-sm text-foreground/70">(11) 99999-9999</p>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 p-4 bg-sky/50 rounded-2xl shadow-md border-2 border-sky/30"
                >
                  <Mail className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm text-foreground/70">contato@donutsartesanais.com</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 p-4 bg-accent/50 rounded-2xl shadow-md border-2 border-accent/30"
                >
                  <MapPin className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Localização</p>
                    <p className="text-sm text-foreground/70">São Paulo, SP</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6 bg-gradient-to-br from-muted to-muted/50 p-8 rounded-3xl shadow-xl border-2 border-primary/10">
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-medium mb-2">Nome *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Seu nome"
                    className="rounded-xl border-2 focus:border-primary transition-all"
                    required
                  />
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="seu@email.com"
                    className="rounded-xl border-2 focus:border-primary transition-all"
                  />
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-medium mb-2">Telefone</label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className="rounded-xl border-2 focus:border-primary transition-all"
                  />
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-sm font-medium mb-2">Mensagem *</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Conte-nos sobre seu pedido ou evento..."
                    className="rounded-xl min-h-[120px] border-2 focus:border-primary transition-all"
                    required
                  />
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
                    size="lg"
                  >
                    <Send className="mr-2" />
                    Enviar via WhatsApp
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
