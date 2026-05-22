import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Heart, Leaf, Package, Sparkles, Star, MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Naryn Flora - Premium Flower Shop Website
 * Design: Luxury Minimalism with Botanical Elegance
 * Color Palette: Milky white, pastel pink, soft green, warm gold accents
 * Typography: Playfair Display (headings) + Lora (body) + Montserrat (accents)
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    // Generate random petals for animation
    const newPetals = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setPetals(newPetals);

    // Scroll listener for parallax and reveal animations
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Botanical Watermark Background */}
      <div className="botanical-watermark">N</div>

      {/* Floating Petals Animation */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            top: "-20px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: `rgba(232, 213, 208, ${0.3 + Math.random() * 0.3})`,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: Math.sin(petal.id) * 100,
            rotate: 360,
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            delay: petal.delay,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Floating Social Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.a
          href="https://www.instagram.com/cvety_naryn_flora"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow"
          title="Instagram"
        >
          <Instagram size={24} />
        </motion.a>
        <motion.a
          href="https://wa.me/996501181100"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow"
          title="WhatsApp"
        >
          <MessageCircle size={24} />
        </motion.a>
      </div>

      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image with Parallax */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/hero-flowers-main-nDN2FgfaKm8ZPJKuCe5VxP.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            y: scrollY * 0.5,
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/20 to-white/40 z-10" />

        {/* Hero Content */}
        <motion.div
          className="relative z-20 text-center px-4 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-foreground mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Naryn Flora
          </motion.h1>

          <motion.p
            className="text-accent-display text-lg md:text-2xl text-foreground/70 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Цветы, которые дарят эмоции
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={() => {
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Посмотреть каталог
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg rounded-full"
              onClick={() => window.open("https://wa.me/996501181100", "_blank")}
            >
              Написать в WhatsApp
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background via-background to-secondary/10">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              О магазине Naryn Flora
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Мы создаем не просто букеты, а истории любви, радости и благодарности. Каждый цветок подобран с заботой.
            </p>
          </motion.div>

          {/* Product Categories Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            {[
              {
                icon: Sparkles,
                title: "Букеты",
                description: "Свежие букеты, собранные с любовью для любого случая",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/bouquet-pink-luxury-VN4H3xhuXe4FTjJ7RMSsQL.webp",
              },
              {
                icon: Leaf,
                title: "Комнатные растения",
                description: "Премиальные растения для вашего дома и офиса",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/potted-plants-luxury-Ac7GM2bgb8sCtin5ZfaF5x.webp",
              },
              {
                icon: Heart,
                title: "Подарочные композиции",
                description: "Стильные композиции для особых моментов",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/gift-flowers-packaging-3UXWx3BaMA6WCH56sWneLs.webp",
              },
              {
                icon: Package,
                title: "Искусственные цветы",
                description: "Вечные цветы, которые не теряют красоту",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/dried-flowers-composition-JnzjCCKMq6gdzXkrYg8i7P.webp",
              },
              {
                icon: Sparkles,
                title: "Сухоцветы",
                description: "Натуральные сухие цветы для долгого удовольствия",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/dried-flowers-composition-JnzjCCKMq6gdzXkrYg8i7P.webp",
              },
              {
                icon: Leaf,
                title: "Стабилизированные цветы",
                description: "Живые цветы, сохраненные на долгие годы",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/dried-flowers-composition-JnzjCCKMq6gdzXkrYg8i7P.webp",
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="glass-card h-full overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden rounded-lg mb-4">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <category.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CATALOG SECTION ===== */}
      <section id="catalog" className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Каталог
            </h2>
            <p className="text-lg text-foreground/60">
              Выберите идеальный букет или композицию
            </p>
          </motion.div>

          {/* Catalog Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            {[
              { name: "Розовый рай", price: "3,500 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/bouquet-pink-luxury-VN4H3xhuXe4FTjJ7RMSsQL.webp" },
              { name: "Нежность", price: "2,800 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/hero-flowers-main-nDN2FgfaKm8ZPJKuCe5VxP.webp" },
              { name: "Премиум подарок", price: "4,200 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/gift-flowers-packaging-3UXWx3BaMA6WCH56sWneLs.webp" },
              { name: "Зелень жизни", price: "2,500 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/potted-plants-luxury-Ac7GM2bgb8sCtin5ZfaF5x.webp" },
              { name: "Вечные цветы", price: "3,000 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/dried-flowers-composition-JnzjCCKMq6gdzXkrYg8i7P.webp" },
              { name: "Сухой шик", price: "2,200 сом", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663621883727/2W5Q6gSHRhYQ9odUh4nTXS/dried-flowers-composition-JnzjCCKMq6gdzXkrYg8i7P.webp" },
            ].map((product, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <Card className="glass-card overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {product.name}
                  </h3>
                  <p className="text-primary text-lg font-bold mb-4">
                    {product.price}
                  </p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full mt-auto"
                    onClick={() => window.open("https://wa.me/996501181100", "_blank")}
                  >
                    Заказать
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== ADVANTAGES SECTION ===== */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/10">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Наши преимущества
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            {[
              { icon: Sparkles, title: "Свежесть", desc: "Только свежие цветы" },
              { icon: Heart, title: "Качество", desc: "Премиальные материалы" },
              { icon: Package, title: "Доставка", desc: "Быстрая доставка" },
              { icon: Leaf, title: "Уникальность", desc: "Авторские композиции" },
              { icon: Star, title: "Забота", desc: "Индивидуальный подход" },
            ].map((advantage, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <div className="glass-card p-6 h-full flex flex-col items-center justify-center hover:shadow-lg transition-all duration-300">
                  <advantage.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {advantage.title}
                  </h3>
                  <p className="text-sm text-foreground/60">
                    {advantage.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== REVIEWS SECTION ===== */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Отзывы клиентов
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            {[
              { name: "Айнура", text: "Прекрасные цветы! Букет был свежий и красивый. Спасибо за быструю доставку!" },
              { name: "Марат", text: "Отличное качество и внимание к деталям. Рекомендую Naryn Flora всем!" },
              { name: "Гулнара", text: "Мне очень понравилось! Цветы прожили долго, а оформление было премиальным." },
            ].map((review, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
              >
                <Card className="glass-card h-full flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-foreground/70 mb-4 flex-grow">
                    "{review.text}"
                  </p>
                  <p className="font-semibold text-foreground">
                    {review.name}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACTS SECTION ===== */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/10">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Контакты
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <motion.div
              variants={itemVariants}
              className="glass-card text-center hover:shadow-lg transition-all duration-300"
            >
              <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Адрес
              </h3>
              <p className="text-foreground/60">
                г. Нарын, ул. Ленина 55<br />
                (рядом с салоном "Наргиз")
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card text-center hover:shadow-lg transition-all duration-300"
            >
              <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Телефон
              </h3>
              <p className="text-foreground/60">
                +996 (501) 18-11-00<br />
                Режим: 24/7
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass-card text-center hover:shadow-lg transition-all duration-300"
            >
              <Instagram className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Instagram
              </h3>
              <a
                href="https://www.instagram.com/cvety_naryn_flora"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                @cvety_naryn_flora
              </a>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" } as any}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={() => window.open("https://wa.me/996501181100", "_blank")}
            >
              Написать в WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg rounded-full"
              onClick={() => window.open("https://www.instagram.com/cvety_naryn_flora", "_blank")}
            >
              Следить в Instagram
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground/5 py-8 border-t border-border">
        <div className="container text-center text-foreground/60 text-sm">
          <p>© 2026 Naryn Flora. Все права защищены.</p>
          <p className="mt-2">Цветы, которые дарят эмоции 🌸</p>
        </div>
      </footer>
    </div>
  );
}
