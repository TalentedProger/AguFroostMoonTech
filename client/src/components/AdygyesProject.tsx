import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Map, MapPin, CloudOff, Route, ExternalLink, MessageCircle } from "lucide-react";
import type { ProjectData } from "@shared/schema";
import AdygyesMap from "./AdygyesMap";
import QRCodeDisplay from "./QRCodeDisplay";

interface Props {
  project: ProjectData;
}

const iconMap: Record<string, any> = {
  Map,
  MapPin,
  CloudOff,
  Route,
};

export default function AdygyesProject({ project }: Props) {
  return (
    <div className="space-y-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <h3 className="text-4xl sm:text-5xl font-bold">{project.name}</h3>
        <p className="text-2xl text-primary font-semibold">{project.tagline}</p>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
          {project.description}
        </p>
      </motion.div>

      {/* Interactive Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h4 className="text-3xl font-bold mb-3">Интерактивная карта</h4>
          <p className="text-muted-foreground">Кликайте на маркеры, чтобы увидеть информацию о местах</p>
        </div>
        <AdygyesMap />
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {project.features.map((feature, index) => {
          const Icon = iconMap[feature.icon];
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full hover-elevate">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      {Icon && <Icon className="h-6 w-6 text-primary" />}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-base">{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Screenshots Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h4 className="text-3xl font-bold mb-3">Скриншоты</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.screenshots.map((screenshot, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="aspect-[9/16] bg-muted rounded-xl overflow-hidden hover-elevate"
            >
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                Screenshot {index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Технический стек</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h4 className="text-3xl font-bold">Участвовать в Adygyes</h4>
                <p className="text-lg text-muted-foreground">
                  Стань локальным экспертом или помоги наполнить карты! Присоединяйтесь к команде проекта.
                </p>
                <div className="space-y-3">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-join-adygyes">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Вступить в команду
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto ml-0 sm:ml-3" data-testid="button-view-map">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Открыть карту
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                <QRCodeDisplay url={project.telegramLink} label="Сканируйте для вступления в Telegram" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
