import { Outfit } from "next/font/google";
import "./globals.css";
import "swiper/swiper-bundle.css";
import "simplebar-react/dist/simplebar.min.css";
import "flatpickr/dist/flatpickr.css";
import { SidebarProvider } from "@/context/SidebarContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/components/school/Toast";
import { AssessmentsProvider } from "@/components/school/AssessmentsStore";
import { InterventionsProvider } from "@/components/school/InterventionsStore";
import { ActivityProvider } from "@/components/school/ActivityStore";

const outfit = Outfit({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <ThemeProvider>
          <SidebarProvider>
            <ToastProvider>
              <AssessmentsProvider>
                <InterventionsProvider>
                  <ActivityProvider>{children}</ActivityProvider>
                </InterventionsProvider>
              </AssessmentsProvider>
            </ToastProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
