import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Palette, Code, Server, Smartphone, Bug, Briefcase } from "lucide-react";
import { teamRoles } from "@/data/projects";

const iconMap: Record<string, any> = {
  Palette,
  Code,
  Server,
  Smartphone,
  Bug,
  Briefcase,
};

const formSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  role: z.string().min(1, "Выберите роль"),
  project: z.string().min(1, "Выберите проект"),
  skills: z.string().min(10, "Опишите ваши навыки (минимум 10 символов)"),
  contact: z.string().min(3, "Укажите контакт (Telegram, email или GitHub)"),
});

type FormData = z.infer<typeof formSchema>;

export default function JoinTeam() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      role: "",
      project: "",
      skills: "",
      contact: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const roleText = teamRoles.find((r) => r.id === data.role)?.title || data.role;
    const message = encodeURIComponent(
      `Привет! Я — ${data.name}. Хочу в команду ${data.project}. Роль: ${roleText}. Навыки: ${data.skills}. Контакт: ${data.contact}`
    );
    
    const telegramUrl = `https://t.me/share/url?url=&text=${message}`;
    window.open(telegramUrl, "_blank");
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      form.reset();
    }, 3000);
  };

  return (
    <section id="join" className="py-20 sm:py-32 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Твоя роль — в команде</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Нам нужны идеи, руки и эмоции. Дизайнер? Разработчик? Тестировщик? Мы найдём задачу под тебя.
          </p>
        </motion.div>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {teamRoles.map((role, index) => {
            const Icon = iconMap[role.icon];
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="h-full hover-elevate">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {Icon && <Icon className="h-5 w-5 text-primary" />}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{role.title}</CardTitle>
                        <CardDescription className="mt-2">{role.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Форма быстрого отклика</CardTitle>
              <CardDescription>
                Заполните форму и мы откроем Telegram с предзаполненным сообщением для вступления в команду
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Имя</FormLabel>
                        <FormControl>
                          <Input placeholder="Иван Иванов" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="project"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Проект</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-project">
                              <SelectValue placeholder="Выберите проект" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Obrazz">Obrazz</SelectItem>
                            <SelectItem value="Adygyes">Adygyes</SelectItem>
                            <SelectItem value="Оба проекта">Оба проекта</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Роль</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-role">
                              <SelectValue placeholder="Выберите роль" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {teamRoles.map((role) => (
                              <SelectItem key={role.id} value={role.id}>
                                {role.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Навыки</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Опишите ваши навыки и опыт..."
                            className="min-h-[100px]"
                            {...field}
                            data-testid="textarea-skills"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ссылка на профиль</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="@username, email или ссылка на GitHub"
                            {...field}
                            data-testid="input-contact"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitted}
                    data-testid="button-submit-join"
                  >
                    {isSubmitted ? "Отправлено! Откроется Telegram..." : "Отправить — вступить в Telegram"}
                  </Button>
                </form>
              </Form>

              <p className="text-sm text-muted-foreground text-center mt-6">
                Мы быстро ответим и предложим небольшую задачу на вход — чтобы понять навыки и дать старт.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
