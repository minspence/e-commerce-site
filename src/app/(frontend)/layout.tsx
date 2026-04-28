import { SanityLive } from "@/sanity/lib/live";
import NavigationBar from "../../components/ui/navigation/NavigationBar";
import Footer from "../../components/ui/navigation/Footer";
export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      <div className="flex-1">{children}</div>
      <SanityLive />
      <Footer />
    </div>
  );
}
