import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <div className="flex gap-1 bg-card border border-border rounded-lg p-1">
        <Button
          onClick={() => setLanguage("en")}
          variant={language === "en" ? "default" : "ghost"}
          size="sm"
          className={`text-xs font-medium ${
            language === "en"
              ? "bg-accent text-accent-foreground"
              : "hover:bg-muted"
          }`}
        >
          EN
        </Button>
        <Button
          onClick={() => setLanguage("ar")}
          variant={language === "ar" ? "default" : "ghost"}
          size="sm"
          className={`text-xs font-medium ${
            language === "ar"
              ? "bg-accent text-accent-foreground"
              : "hover:bg-muted"
          }`}
        >
          العربية
        </Button>
        <Button
          onClick={() => setLanguage("fr")}
          variant={language === "fr" ? "default" : "ghost"}
          size="sm"
          className={`text-xs font-medium ${
            language === "fr"
              ? "bg-accent text-accent-foreground"
              : "hover:bg-muted"
          }`}
        >
          FR
        </Button>
      </div>
    </div>
  );
}
