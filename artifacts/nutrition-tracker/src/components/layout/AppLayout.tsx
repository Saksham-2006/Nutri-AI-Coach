import { Link, useLocation } from "wouter";
import { Apple, LineChart, Brain, User as UserIcon, LogOut } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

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
    { href: "/insights", icon: LineChart, label: "Insights" },
    { href: "/ai", icon: Brain, label: "How AI Works" },
    { href: "/profile", icon: UserIcon, label: "Profile" },
  ];

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border p-4 flex items-center justify-between">
        <h1 className="text-xl font-serif text-foreground">{title}</h1>
      </header>

      {/* Desktop Sidebar / Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-card border-t border-border pb-safe md:pb-0 md:relative md:w-64 md:border-t-0 md:border-r md:flex md:flex-col md:bg-sidebar">
        <div className="hidden md:flex p-6">
          <div className="flex items-center gap-2 text-primary-foreground">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm">
              <Apple className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-medium tracking-tight">Nourish</span>
          </div>
        </div>

        <div className="flex md:flex-col justify-around md:justify-start px-2 py-2 md:px-4 md:py-0 md:gap-1 flex-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="flex-1 md:flex-none">
                <div
                  className={cn(
                    "flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-2xl md:rounded-xl transition-all duration-200",
                    isActive
                      ? "text-primary-foreground md:bg-primary md:text-primary-foreground md:shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <div className={cn(
                    "md:w-auto md:h-auto w-12 h-8 rounded-full flex items-center justify-center transition-colors",
                    isActive && "bg-primary/20 md:bg-transparent text-primary md:text-current"
                  )}>
                    <item.icon className="w-5 h-5 md:w-5 md:h-5" />
                  </div>
                  <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block p-4 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-0 overflow-y-auto w-full max-w-5xl mx-auto">
        <div className="p-4 md:p-8">
          <div className="hidden md:block mb-8">
            <h1 className="text-3xl font-serif text-foreground tracking-tight">{title}</h1>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
