import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket } from "lucide-react";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToJoin = () => {
    document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/10">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Создаём продукты.{" "}
                <span className="text-primary">Вместе.</span>
              </motion.h1>
              <motion.p
                className="text-xl sm:text-2xl text-muted-foreground max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Два студенческих проекта — от идеи до MVP. Хочешь участвовать в следующем?
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="text-base font-semibold"
                data-testid="button-view-projects"
              >
                Посмотреть проекты
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-base font-semibold backdrop-blur-sm"
                data-testid="button-join-telegram-hero"
              >
                <a href="https://t.me/student_projects_channel" target="_blank" rel="noopener noreferrer">
                  <Rocket className="mr-2 h-5 w-5" />
                  Присоединиться в Telegram
                </a>
              </Button>
            </motion.div>

            {/* Short "About us" */}
            <motion.div
              className="pt-8 border-t border-border"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <p className="text-base text-foreground/80 leading-relaxed">
                Мы — студенты, делаем реальные приложения: гид по Адыгее (Adygyes) и визуальный гардероб с AI (Obrazz). 
                Научим, покажем и поможем сделать ваш первый про-проект.
              </p>
            </motion.div>
          </motion.div>

          {/* Right side: Animated cards collage */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] hidden lg:block"
          >
            {/* Floating cards */}
            {[
              { delay: 0, x: 0, y: 0, rotate: -5, img: "/images/obrazz/wardrobe-screen.png" },
              { delay: 0.2, x: 50, y: 100, rotate: 5, img: "/images/obrazz/outfit-creation.png" },
              { delay: 0.4, x: -30, y: 200, rotate: -3, img: "/images/adygyes/map-overview.png" },
              { delay: 0.6, x: 70, y: 300, rotate: 7, img: "/images/obrazz/ai-result.png" },
            ].map((card, index) => (
              <motion.div
                key={index}
                className="absolute w-64 h-96 bg-card border border-card-border rounded-xl shadow-lg overflow-hidden"
                style={{
                  left: `${card.x}px`,
                  top: `${card.y}px`,
                }}
                initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: card.rotate,
                  y: [0, -10, 0],
                }}
                transition={{
                  opacity: { delay: card.delay, duration: 0.6 },
                  scale: { delay: card.delay, duration: 0.6 },
                  rotate: { delay: card.delay, duration: 0.6 },
                  y: {
                    delay: card.delay + 0.6,
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.05, rotate: 0 }}
              >
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <div className="text-muted-foreground text-sm">Screenshot {index + 1}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div className="w-1.5 h-1.5 bg-foreground/30 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}
