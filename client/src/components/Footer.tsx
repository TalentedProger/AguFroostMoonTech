import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Github, Linkedin } from "lucide-react";
import { SiTelegram } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">О проектах</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Студенческие проекты Obrazz и Adygyes — реальные приложения, созданные с нуля командой энтузиастов.
            </p>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-bold text-lg mb-4">Проекты</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    setTimeout(() => {
                      const obrazzTab = document.querySelector('[data-testid="tab-obrazz"]') as HTMLElement;
                      obrazzTab?.click();
                    }, 500);
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-obrazz"
                >
                  Obrazz
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    setTimeout(() => {
                      const adygyesTab = document.querySelector('[data-testid="tab-adygyes"]') as HTMLElement;
                      adygyesTab?.click();
                    }, 500);
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-adygyes"
                >
                  Adygyes
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-join"
                >
                  Присоединиться
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Контакты</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@projects.edu"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/projects_channel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <SiTelegram className="h-4 w-4" />
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/yourorg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/yourorg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-lg mb-4">Соцсети</h3>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="icon"
                asChild
                data-testid="social-telegram"
              >
                <a href="https://t.me/projects_channel" target="_blank" rel="noopener noreferrer">
                  <SiTelegram className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                asChild
                data-testid="social-github"
              >
                <a href="https://github.com/yourorg" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                asChild
                data-testid="social-linkedin"
              >
                <a href="https://linkedin.com/company/yourorg" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                asChild
                data-testid="social-email"
              >
                <a href="mailto:contact@projects.edu">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} Студенческие проекты. Проекты созданы студентами; университет поддерживает инициативу.
          </p>
          <p className="text-center sm:text-right">
            Сделано с ❤️ студентами для студентов
          </p>
        </div>
      </div>
    </footer>
  );
}
