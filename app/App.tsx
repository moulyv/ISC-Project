import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { StudyTimer } from "./components/StudyTimer";
import { Courses } from "./components/Courses";
import { Notes } from "./components/Notes";
import { Tasks } from "./components/Tasks";
import { Grades } from "./components/Grades";
import { Button } from "./components/ui/button";
import { 
  LayoutDashboard, 
  Clock, 
  BookOpen, 
  StickyNote, 
  CheckSquare, 
  GraduationCap,
  Menu,
  X
} from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "timer", name: "Study Timer", icon: Clock },
    { id: "courses", name: "Courses", icon: BookOpen },
    { id: "tasks", name: "Tasks", icon: CheckSquare },
    { id: "notes", name: "Notes", icon: StickyNote },
    { id: "grades", name: "Grades", icon: GraduationCap },
  ];

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentView} />;
      case "timer":
        return <StudyTimer />;
      case "courses":
        return <Courses />;
      case "tasks":
        return <Tasks />;
      case "notes":
        return <Notes />;
      case "grades":
        return <Grades />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <h1 className="text-xl">StudyCompanion</h1>
          </div>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  onClick={() => setCurrentView(item.id)}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Button>
              );
            })}
          </nav>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t">
            <nav className="container px-4 py-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentView === item.id ? "default" : "ghost"}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="container px-4 py-8">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© 2026 StudyCompanion. Your intelligent study partner for university success.</p>
        </div>
      </footer>
    </div>
  );
}
