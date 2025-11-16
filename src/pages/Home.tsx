import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Heart, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-donuts.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/40 mix-blend-multiply z-10" />
          <img
            src={heroImage}
            alt="Donuts coloridos artesanais"
            className="w-full h-full object-cover"
          />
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
              <Sparkles className="w-16 h-16 text-secondary" />
            </motion.div>
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Donuts Artesanais
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Doces deliciosos feitos com carinho para suas festas, lembrancinhas e momentos especiais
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
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-2xl transition-all hover:scale-110 animate-pulse-soft"
                >
                  Faça seu Pedido <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link to="/flavors">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white/90 hover:bg-white text-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-2xl transition-all hover:scale-110"
                >
                  Ver Sabores
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-9xl">🍩</div>
          <div className="absolute bottom-10 right-10 text-9xl">🍩</div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Por que escolher nossos donuts?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-12 h-12" />,
                title: "Feitos com Carinho",
                description: "Cada donut é preparado artesanalmente com ingredientes selecionados",
                color: "bg-primary/10 border-primary/20 hover:bg-primary/20",
                iconColor: "text-primary",
              },
              {
                icon: <Star className="w-12 h-12" />,
                title: "Sabores Únicos",
                description: "Variedade de sabores deliciosos para todos os gostos",
                color: "bg-secondary/10 border-secondary/20 hover:bg-secondary/20",
                iconColor: "text-secondary",
              },
              {
                icon: <Gift className="w-12 h-12" />,
                title: "Personalizados",
                description: "Personalizamos para suas festas e eventos especiais",
                color: "bg-accent/10 border-accent/20 hover:bg-accent/20",
                iconColor: "text-accent",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`${feature.color} p-8 rounded-3xl text-center border-2 shadow-md hover:shadow-2xl transition-all duration-300`}
              >
                <motion.div
                  className={`flex justify-center mb-4 ${feature.iconColor}`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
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
              className="text-4xl md:text-5xl font-bold mb-6"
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
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-2xl transition-all hover:scale-110"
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
