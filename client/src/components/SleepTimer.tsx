import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, X } from "lucide-react";

interface SleepTimerProps {
  isOpen: boolean;
  onClose: () => void;
  onSetTimer: (minutes: number) => void;
  timeRemaining: number | null;
  onCancelTimer: () => void;
}

export default function SleepTimer({
  isOpen,
  onClose,
  onSetTimer,
  timeRemaining,
  onCancelTimer,
}: SleepTimerProps) {
  const [selectedMinutes, setSelectedMinutes] = useState(15);
  const presets = [5, 10, 15, 30, 45, 60, 90, 120];

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Clock className="w-5 h-5 text-accent" />
            Sleep Timer
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {timeRemaining && (
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Time Remaining</p>
              <p className="text-2xl font-bold text-accent">
                {formatTime(timeRemaining)}
              </p>
              <Button
                onClick={onCancelTimer}
                variant="outline"
                size="sm"
                className="mt-3 w-full border-accent/50 hover:bg-accent/10"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel Timer
              </Button>
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-foreground mb-3">
              Select Duration
            </p>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((minutes) => (
                <Button
                  key={minutes}
                  onClick={() => setSelectedMinutes(minutes)}
                  variant={selectedMinutes === minutes ? "default" : "outline"}
                  className={`text-xs ${
                    selectedMinutes === minutes
                      ? "bg-accent text-accent-foreground"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  {minutes}m
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={() => {
              onSetTimer(selectedMinutes);
              onClose();
            }}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
          >
            Set Timer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
