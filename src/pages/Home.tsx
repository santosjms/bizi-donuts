import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Heart, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import SprinklesFalling from "@/components/Sprinkles";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-400 via-pink-300 to-rose-400">
        <SprinklesFalling />
        
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 backdrop-blur-sm" />
        </motion.div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="inline-block mb-4"
            >
              <Sparkles className="w-24 h-24 text-accent drop-shadow-lg" />
            </motion.div>
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Donuts Artesanais
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-white/95 mb-8 max-w-2xl mx-auto drop-shadow-lg font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Donuts deliciosos feitos com carinho para suas festas, lembrancinhas e momentos especiais
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-primary/50 transition-all hover:scale-110 animate-pulse-soft"
                >
                  Faça seu Pedido <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link to="/flavors">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white hover:bg-white/95 text-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-secondary/50 transition-all hover:scale-110"
                >
                  Ver Sabores
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-9xl">🍩</div>
          <div className="absolute bottom-10 right-10 text-9xl">🍩</div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-foreground"
          >
            Por que escolher nossos donuts?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-12 h-12" />,
                title: "Feitos com Carinho",
                description: "Cada donut é preparado artesanalmente com ingredientes selecionados",
                bgColor: "bg-gradient-to-br from-primary/20 to-primary/10",
                borderColor: "border-primary/30",
                hoverBg: "hover:from-primary/30 hover:to-primary/20",
                iconColor: "text-primary",
              },
              {
                icon: <Star className="w-12 h-12" />,
                title: "Sabores Únicos",
                description: "Variedade de sabores deliciosos para todos os gostos",
                bgColor: "bg-gradient-to-br from-secondary/50 to-secondary/50",
                borderColor: "border-secondary/30",
                hoverBg: "hover:from-secondary/30 hover:to-secondary/20",
                iconColor: "text-secondary",
              },
              {
                icon: <Gift className="w-12 h-12" />,
                title: "Personalizados",
                description: "Personalizamos para suas festas e eventos especiais",
                bgColor: "bg-gradient-to-br from-accent/30 to-accent/20",
                borderColor: "border-accent/40",
                hoverBg: "hover:from-accent/40 hover:to-accent/30",
                iconColor: "text-accent-foreground",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`${feature.bgColor} ${feature.hoverBg} p-8 rounded-3xl text-center border-2 ${feature.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <motion.div
                  className={`flex justify-center mb-4 ${feature.iconColor} drop-shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/55 via-secondary/55 to-accent/55 relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-20 -right-20 text-[300px] opacity-10"
        >
          🍩
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-20 -left-20 text-[300px] opacity-10"
        >
          🍩
        </motion.div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Pronto para adoçar seu dia?
            </motion.h2>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              Entre em contato e faça seu pedido personalizado
            </p>
            <Link to="/flavors">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-secondary/50 transition-all hover:scale-110"
              >
                Ver Sabores <Star className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;