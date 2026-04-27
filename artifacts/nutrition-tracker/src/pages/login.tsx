import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLogin, useGetCurrentUser, getGetCurrentUserQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  
  const { data: user, isLoading: isLoadingUser } = useGetCurrentUser({
    query: { retry: false, queryKey: getGetCurrentUserQueryKey() }
  });

  useEffect(() => {
    if (user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        localStorage.setItem("nutrition_token", data.token);
        queryClient.invalidateQueries();
        toast.success("Welcome back!");
        setLocation("/");
      },
      onError: (error: any) => {
        toast.error(error.message || "Failed to log in");
      },
    },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    loginMutation.mutate({ data });
  };

  if (isLoadingUser) return null;

  return (
    <div className="min-h-[100dvh] flex bg-background items-center justify-center p-4">
      <div className="w-full max-w-md bg-card p-8 rounded-3xl shadow-sm border border-border">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-primary text-2xl">🌱</span>
          </div>
          <h1 className="text-3xl font-serif text-foreground tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Log in to your daily nutrition journal</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Email</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="hello@example.com" 
                      className="bg-background border-border focus-visible:ring-primary h-12 rounded-xl" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Password</FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="bg-background border-border focus-visible:ring-primary h-12 rounded-xl" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl text-primary-foreground font-medium shadow-sm hover:shadow-md transition-all mt-4"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign in"}
            </Button>
          </form>
        </Form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button 
            onClick={() => setLocation("/register")}
            className="text-primary font-medium hover:underline"
          >
            Start your journey
          </button>
        </div>
      </div>
    </div>
  );
}
