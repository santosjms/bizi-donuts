import { motion } from "framer-motion";
import { Heart, Star, Award } from "lucide-react";
import aboutImage from "@/assets/about-baking.jpg";

const About = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Carinho",
      description: "Cada donut é feito com amor e dedicação",
      color: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20",
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Sabor",
      description: "Ingredientes selecionados para o melhor gosto",
      color: "bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualidade",
      description: "Compromisso com a excelência em cada detalhe",
      color: "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 relative overflow-hidden">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 right-20 text-8xl opacity-10"
        >
          🍩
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
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Nossa História
            </motion.h1>
            <p className="text-xl text-foreground/80">
              Transformando momentos especiais em memórias deliciosas
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform group-hover:rotate-3 transition-transform duration-300"></div>
              <img
                src={aboutImage}
                alt="Confeitando donuts artesanais"
                className="rounded-3xl shadow-2xl relative z-10 w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.h2
                className="text-3xl font-bold"
                whileHover={{ scale: 1.05 }}
              >
                Uma Paixão por Doces
              </motion.h2>
              <motion.p
                className="text-lg text-foreground/80 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Tudo começou com o amor pela confeitaria e o desejo de criar doces que pudessem alegrar
                os momentos especiais das pessoas. Cada donut é preparado com carinho, usando receitas
                artesanais e ingredientes cuidadosamente selecionados.
              </motion.p>
              <motion.p
                className="text-lg text-foreground/80 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Nossa missão é transformar suas festas, lembrancinhas e momentos do dia a dia em
                experiências inesquecíveis através de donuts deliciosos e personalizados.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 text-9xl"
          >
            ✨
          </motion.div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Nossos Valores
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.08, y: -10 }}
                className={`${value.color} p-8 rounded-3xl text-center border-2 shadow-md hover:shadow-2xl transition-all duration-300`}
              >
                <motion.div
                  className="flex justify-center mb-4"
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {value.icon}
                </motion.div>
                <h3 className="text-2xl font-semibold mb-3">{value.title}</h3>
                <p className="text-foreground/80">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
