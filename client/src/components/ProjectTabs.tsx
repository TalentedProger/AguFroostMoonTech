import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { projectsData } from "@/data/projects";
import ObbrazzProject from "./ObbrazzProject";
import AdygyesProject from "./AdygyesProject";

export default function ProjectTabs() {
  const [activeTab, setActiveTab] = useState<"obrazz" | "adygyes">("obrazz");

  return (
    <section id="projects" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Наши проекты</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            От идеи до MVP. Узнайте больше о каждом проекте и присоединяйтесь к команде.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "obrazz" | "adygyes")} className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-12" data-testid="tabs-projects">
              <TabsTrigger value="obrazz" className="text-base font-semibold" data-testid="tab-obrazz">
                Obrazz
              </TabsTrigger>
              <TabsTrigger value="adygyes" className="text-base font-semibold" data-testid="tab-adygyes">
                Adygyes
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="obrazz" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ObbrazzProject project={projectsData[0]} />
            </motion.div>
          </TabsContent>

          <TabsContent value="adygyes" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <AdygyesProject project={projectsData[1]} />
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
