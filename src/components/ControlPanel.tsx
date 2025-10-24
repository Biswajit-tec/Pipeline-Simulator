import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react";
import { Label } from "@/components/ui/label";

interface ControlPanelProps {
  currentCycle: number;
  totalCycles: number;
  isPlaying: boolean;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function ControlPanel({
  currentCycle,
  totalCycles,
  isPlaying,
  speed,
  onPlay,
  onPause,
  onStep,
  onReset,
  onSpeedChange,
}: ControlPanelProps) {
  const handleSpeedChange = (value: number[]) => {
    // Convert slider value (0-100) to speed (2000ms-200ms)
    const newSpeed = 2000 - (value[0] * 18);
    onSpeedChange(newSpeed);
  };

  const speedPercentage = ((2000 - speed) / 18);

  return (
    <div className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border">
      <div className="flex gap-2">
        {isPlaying ? (
          <Button onClick={onPause} size="sm" variant="default" className="gap-2">
            <Pause className="w-4 h-4" />
            Pause
          </Button>
        ) : (
          <Button onClick={onPlay} size="sm" variant="default" className="gap-2">
            <Play className="w-4 h-4" />
            Play
          </Button>
        )}
        <Button onClick={onStep} size="sm" variant="outline" className="gap-2" disabled={isPlaying}>
          <SkipForward className="w-4 h-4" />
          Step
        </Button>
        <Button onClick={onReset} size="sm" variant="outline" className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>

      <div className="flex-1 flex items-center gap-3">
        <Label className="text-sm font-medium whitespace-nowrap">Speed:</Label>
        <Slider
          value={[speedPercentage]}
          onValueChange={handleSpeedChange}
          max={100}
          step={1}
          className="flex-1"
        />
        <span className="text-sm font-mono text-muted-foreground w-16">
          {(1000 / speed).toFixed(1)}x
        </span>
      </div>

      <div className="text-sm font-mono">
        <span className="text-accent font-bold">Cycle {currentCycle}</span>
        <span className="text-muted-foreground"> / {totalCycles - 1}</span>
      </div>
    </div>
  );
}
