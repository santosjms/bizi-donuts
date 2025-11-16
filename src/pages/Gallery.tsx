import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import chocolateDonut from "@/assets/donut-chocolate.jpg";
import strawberryDonut from "@/assets/donut-strawberry.jpg";
import caramelDonut from "@/assets/donut-caramel.jpg";

const Gallery = () => {
  const images = [
    { src: gallery1, color: "from-pink-200 to-pink-300" },
    { src: gallery2, color: "from-purple-200 to-purple-300" },
    { src: gallery3, color: "from-yellow-200 to-yellow-300" },
    { src: chocolateDonut, color: "from-amber-200 to-amber-300" },
    { src: strawberryDonut, color: "from-pink-200 to-pink-300" },
    { src: caramelDonut, color: "from-orange-200 to-orange-300" },
    { emoji: "🍮", color: "from-green-200 to-green-300" },
    { emoji: "🍭", color: "from-red-200 to-red-300" },
    { emoji: "🧇", color: "from-indigo-200 to-indigo-300" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-mint/50 via-sky/50 to-accent/50 relative overflow-hidden">
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-20 text-9xl opacity-10"
        >
          📸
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
              Nossa Galeria
            </motion.h1>
            <p className="text-xl text-foreground/80">
              Confira alguns dos nossos trabalhos mais especiais
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 3, zIndex: 10 }}
                className={`${
                  image.src ? "bg-white" : `bg-gradient-to-br ${image.color}`
                } aspect-square rounded-3xl flex items-center justify-center shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden group`}
              >
                {image.src ? (
                  <motion.img
                    src={image.src}
                    alt="Donut artesanal"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <motion.div
                    className="text-8xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                  >
                    {image.emoji}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"
        ></motion.div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl font-bold mb-6"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Veja Mais no Instagram
            </motion.h2>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              Acompanhe nosso Instagram para ver mais fotos dos nossos donuts e ficar por dentro das novidades!
            </p>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition-all"
            >
              📸 Seguir no Instagram
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
