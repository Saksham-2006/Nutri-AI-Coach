import { Link, useLocation } from "wouter";
import { Apple, LineChart, Brain, User as UserIcon, LogOut, PlusCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

interface AppLayoutProps {
  children: React.ReactNode;
  title: string;
}

export function AppLayout({ children, title }: AppLayoutProps) {
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    localStorage.removeItem("nutrition_token");
    queryClient.clear();
    setLocation("/login");
  };

  const navItems = [
    { href: "/", icon: Apple, label: "Today" },
    { href: "/add", icon: PlusCircle, label: "Add" },
    { href: "/insights", icon: LineChart, label: "Insights" },
    { href: "/ai", icon: Brain, label: "AI" },
    { href: "/profile", icon: UserIcon, label: "Profile" },
  ];

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 h-14 flex items-center justify-between">
        <h1 className="text-base font-semibold tracking-tight text-foreground" data-testid="text-page-title">{title}</h1>
        <ThemeToggle />
      </header>

      {/* Desktop Sidebar / Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-card border-t border-border pb-safe md:pb-0 md:relative md:w-60 md:border-t-0 md:border-r md:flex md:flex-col md:bg-sidebar">
        <div className="hidden md:flex items-center gap-2.5 px-5 py-5 border-b border-border">
          <div className="w-7 h-7 rounded-md bg-foreground flex items-center justify-center">
            <Apple className="w-4 h-4 text-background" strokeWidth={2.25} />
          </div>
          <span className="font-semibold text-base tracking-tight text-foreground">Nourish</span>
        </div>

        <div className="flex md:flex-col justify-around md:justify-start px-2 py-2 md:px-3 md:py-3 md:gap-0.5 flex-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="flex-1 md:flex-none">
                <div
                  className={cn(
                    "flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-2.5 px-2 py-2 md:px-3 md:py-2 rounded-md transition-colors",
                    isActive
                      ? "text-foreground md:bg-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/60",
                  )}
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                >
                  <item.icon className="w-4 h-4 md:w-4 md:h-4" strokeWidth={2} />
                  <span className="text-[10px] md:text-sm font-medium leading-none md:leading-normal">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex flex-col gap-1 p-3 border-t border-border">
          <ThemeToggle variant="full" />
          <button
            onClick={handleLogout}
            data-testid="button-sign-out"
            className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-0 overflow-y-auto w-full">
        <div className="max-w-5xl mx-auto px-4 md:px-10 py-6 md:py-10">
          <div className="hidden md:flex items-center justify-between mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-page-title">
              {title}
            </h1>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
