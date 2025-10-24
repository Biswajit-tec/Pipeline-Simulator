import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, RotateCcw } from "lucide-react";

interface InstructionInputProps {
  onSimulate: (instructions: string[], withForwarding: boolean) => void;
}

const DEFAULT_INSTRUCTIONS = `ADD R1, R2, R3
SUB R4, R1, R5
AND R6, R1, R7
OR R8, R1, R9
LW R10, 0(R1)`;

export function InstructionInput({ onSimulate }: InstructionInputProps) {
  const [instructions, setInstructions] = useState(DEFAULT_INSTRUCTIONS);
  const [withForwarding, setWithForwarding] = useState(false);

  const handleSimulate = () => {
    const lines = instructions.split("\n").filter((line) => line.trim());
    onSimulate(lines, withForwarding);
  };

  const handleReset = () => {
    setInstructions(DEFAULT_INSTRUCTIONS);
    setWithForwarding(false);
  };

  return (
    <Card className="h-full flex flex-col shadow-lg border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">Instruction Input</CardTitle>
        <CardDescription>Enter assembly instructions to simulate</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <Label htmlFor="instructions" className="text-sm font-medium">
            Assembly Instructions
          </Label>
          <Textarea
            id="instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="flex-1 font-mono text-sm resize-none"
            placeholder="ADD R1, R2, R3"
          />
          <p className="text-xs text-muted-foreground">
            Example formats: ADD R1, R2, R3 | SUB R4, R1, R5 | LW R1, 0(R2)
          </p>
        </div>

        <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
          <div className="flex flex-col gap-1">
            <Label htmlFor="forwarding" className="text-sm font-medium">
              Data Forwarding
            </Label>
            <p className="text-xs text-muted-foreground">
              Enable forwarding to reduce pipeline stalls
            </p>
          </div>
          <Switch
            id="forwarding"
            checked={withForwarding}
            onCheckedChange={setWithForwarding}
          />
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleSimulate}
            className="flex-1 gap-2 bg-primary hover:bg-primary/90"
            size="lg"
          >
            <Play className="w-4 h-4" />
            Simulate Pipeline
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
