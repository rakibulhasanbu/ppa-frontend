import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertProvider } from "@/providers/AlertProvider";
import { ThemeProvider } from "@/providers/theme-provider";

export const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <ThemeProvider>
            <AlertProvider>
                <TooltipProvider>
                    <Toaster richColors position="top-right" />
                    { children }
                </TooltipProvider>
            </AlertProvider>
        </ThemeProvider>
    )
};