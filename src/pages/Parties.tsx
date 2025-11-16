import { motion } from "framer-motion";
import { Gift, Cake, Heart, Sparkles } from "lucide-react";
import partyImage from "@/assets/party-display.jpg";

const Parties = () => {
  const packages = [
    {
      icon: <Cake className="w-12 h-12" />,
      title: "Festas de Aniversário",
      description: "Kits personalizados com decoração temática para tornar sua festa inesquecível",
      items: ["12, 24 ou 36 donuts", "Decoração personalizada", "Embalagens temáticas"],
      color: "bg-primary/10 hover:bg-primary/20 border-primary/20",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Chá de Bebê",
      description: "Donuts delicados em tons pastel para celebrar a chegada do seu bebê",
      items: ["Cores personalizadas", "Tags decorativas", "Caixas especiais"],
      color: "bg-sky/50 hover:bg-sky/70 border-sky/30",
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Casamentos",
      description: "Elegância e sofisticação para o dia mais especial da sua vida",
      items: ["Design sofisticado", "Mesa de donuts", "Embalagens premium"],
      color: "bg-accent/50 hover:bg-accent/70 border-accent/30",
    },
    {
      icon: <Gift className="w-12 h-12" />,
      title: "Lembrancinhas",
      description: "Presenteie com amor em qualquer ocasião especial",
      items: ["Embalagens individuais", "Tags personalizadas", "Mini donuts"],
      color: "bg-mint/70 hover:bg-mint border-mint/50",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-accent/20 via-primary/20 to-sky/20 relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 text-9xl opacity-10"
        >
          🎉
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
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              Festas & Lembrancinhas
            </motion.h1>
            <p className="text-xl text-foreground/80">
              Torne suas celebrações ainda mais especiais com nossos kits personalizados
            </p>
          </motion.div>
        </div>
      </section>

      {/* Party Display Image */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={partyImage}
              alt="Display de festa com donuts coloridos"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`${pkg.color} p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2`}
              >
                <motion.div
                  className="flex items-start gap-4 mb-6"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className="text-primary"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {pkg.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
                    <p className="text-foreground/80">{pkg.description}</p>
                  </div>
                </motion.div>
                <div className="space-y-2">
                  {pkg.items.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-primary rounded-full"
                        whileHover={{ scale: 2 }}
                      ></motion.div>
                      <span className="text-foreground/80">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-10 -right-10 text-[200px] opacity-5"
        >
          🎂
        </motion.div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">Personalizamos Tudo!</h2>
            <p className="text-xl text-foreground/80 mb-8">
              Cores, sabores, decorações e embalagens pensadas especialmente para o seu evento. 
              Cada detalhe é cuidadosamente preparado para tornar seu momento único e inesquecível.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              {["🎨 Cores Personalizadas", "🍰 Sabores Exclusivos", "📦 Embalagens Especiais"].map(
                (feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-card p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
                  >
                    <p className="text-lg font-semibold">{feature}</p>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Parties;
