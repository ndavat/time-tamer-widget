import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const Timer = () => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState("");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            setIsRunning(false);
            toast.success("Timer finished!");
            const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3");
            audio.play();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    const minutes = parseInt(inputMinutes);
    if (isNaN(minutes) || minutes <= 0) {
      toast.error("Please enter a valid number of minutes");
      return;
    }
    setTimeLeft(minutes * 60);
    setIsRunning(true);
    setInputMinutes("");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] bg-clock-background rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6 text-clock-display">Timer</h2>
      <div className="text-4xl sm:text-6xl font-mono mb-8 text-clock-display">{formatTime(timeLeft)}</div>
      <div className="flex w-full flex-col sm:flex-row gap-4 items-center">
        {!isRunning ? (
          <>
            <Input
              type="number"
              placeholder="Minutes"
              value={inputMinutes}
              onChange={(e) => setInputMinutes(e.target.value)}
              className="w-full sm:w-24 text-lg sm:text-xl"
            />
            <Button onClick={startTimer} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
              Start
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => setIsRunning(false)} variant="outline" className="w-full sm:w-auto">
              Pause
            </Button>
            <Button onClick={() => setTimeLeft(0)} variant="destructive" className="w-full sm:w-auto">
              Reset
            </Button>
          </>
        )}
      </div>
    </div>
  );
};