import { useState } from "react";
import { Home, AlertTriangle, History, Mail } from "lucide-react";
import HomePage from "@/components/HomePage";
import AlertsPanel from "@/components/AlertsPanel";
import HistoryPanel from "@/components/HistoryPanel";
import ContactUsPanel from "@/components/ContactUsPanel";

type Panel = "home" | "alerts" | "history" | "contact";

interface NavItem {
  id: Panel;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home Page", icon: Home },
  { id: "alerts", label: "Alerts", icon: AlertTriangle },
  { id: "history", label: "History", icon: History },
  { id: "contact", label: "Contact Us", icon: Mail },
];

export default function InfernoApp() {
  const [activePanel, setActivePanel] = useState<Panel>("home");

  const renderPanel = () => {
    switch (activePanel) {
      case "home":
        return <HomePage />;
      case "alerts":
        return <AlertsPanel />;
      case "history":
        return <HistoryPanel />;
      case "contact":
        return <ContactUsPanel />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <nav className="w-64 bg-card border-r border-primary/20 p-6 flex flex-col gap-2">
        <div className="mb-8">
          <h1 
            className="text-2xl font-bold text-primary tracking-wider"
            style={{ fontFamily: 'Orbitron, Poppins, sans-serif' }}
          >
            INFERNO
          </h1>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 ${
                isActive
                  ? "bg-primary text-black font-semibold"
                  : "text-primary hover-elevate active-elevate-2"
              }`}
              data-testid={`button-nav-${item.id}`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <main className="flex-1 overflow-auto">
        <div className="transition-opacity duration-300">
          {renderPanel()}
        </div>
      </main>
    </div>
  );
}
