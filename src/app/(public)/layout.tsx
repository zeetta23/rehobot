import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/cookies/CookieBanner";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { OrigenTracker } from "@/components/analytics/OrigenTracker";
import { OrganizacionJsonLd } from "@/components/seo/OrganizacionJsonLd";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
      <CookieBanner />
      <AnalyticsTracker />
      <GoogleAnalytics />
      <OrigenTracker />
      <OrganizacionJsonLd />
    </>
  );
}
