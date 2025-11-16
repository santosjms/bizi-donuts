import { motion } from "framer-motion";
import chocolateDonut from "@/assets/donut-chocolate.jpg";
import strawberryDonut from "@/assets/donut-strawberry.jpg";
import caramelDonut from "@/assets/donut-caramel.jpg";

const Flavors = () => {
  const flavors = [
    {
      name: "Chocolate Belga",
      image: chocolateDonut,
      description: "Cobertura de chocolate belga e recheio cremoso",
      color: "hover:shadow-amber-200/50",
    },
    {
      name: "Morango Fresh",
      image: strawberryDonut,
      description: "Morango fresco com cobertura de chocolate branco",
      color: "hover:shadow-pink-200/50",
    },
    {
      name: "Caramelo Salgado",
      image: caramelDonut,
      description: "Caramelo artesanal com toque de sal marinho",
      color: "hover:shadow-orange-200/50",
    },
    {
      name: "Nutella Dream",
      emoji: "🌰",
      description: "Recheio generoso de Nutella e avelãs",
      color: "bg-amber-50 hover:bg-amber-100 hover:shadow-amber-200/50",
    },
    {
      name: "Limão Siciliano",
      emoji: "🍋",
      description: "Glacê de limão siciliano refrescante",
      color: "bg-yellow-100 hover:bg-yellow-200 hover:shadow-yellow-200/50",
    },
    {
      name: "Cookies & Cream",
      emoji: "🍪",
      description: "Cobertura de cookies triturados e creme",
      color: "bg-slate-100 hover:bg-slate-200 hover:shadow-slate-200/50",
    },
    {
      name: "Red Velvet",
      emoji: "❤️",
      description: "Massa red velvet com cream cheese",
      color: "bg-rose-100 hover:bg-rose-200 hover:shadow-rose-200/50",
    },
    {
      name: "Pistache",
      emoji: "🥜",
      description: "Cobertura de pistache italiano",
      color: "bg-green-100 hover:bg-green-200 hover:shadow-green-200/50",
    },
    {
      name: "Doce de Leite",
      emoji: "🥛",
      description: "Doce de leite argentino cremoso",
      color: "bg-amber-100 hover:bg-amber-200 hover:shadow-amber-200/50",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/20 via-primary/20 to-accent/20 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 right-10 text-9xl opacity-10"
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
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Nossos Sabores
            </motion.h1>
            <p className="text-xl text-foreground/80">
              Explore nossa deliciosa variedade de sabores artesanais
            </p>
          </motion.div>
        </div>
      </section>

      {/* Flavors Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {flavors.map((flavor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.08, rotate: 2, y: -10 }}
                className={`${flavor.color || "bg-white"} p-6 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary/20 overflow-hidden group`}
              >
                {flavor.image ? (
                  <motion.div
                    className="mb-4 rounded-2xl overflow-hidden"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={flavor.image}
                      alt={flavor.name}
                      className="w-full h-48 object-cover"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                  >
                    {flavor.emoji}
                  </motion.div>
                )}
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {flavor.name}
                </h3>
                <p className="text-foreground/70">{flavor.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Orders CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-10 left-10 text-9xl opacity-10"
        >
          ✨
        </motion.div>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Não encontrou seu sabor favorito?</h2>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              Entre em contato e faremos um donut personalizado especialmente para você!
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Flavors;
