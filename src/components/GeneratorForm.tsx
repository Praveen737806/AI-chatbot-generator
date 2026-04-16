import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ChatbotConfig, generateSystemPrompt } from "@/lib/chatbot";
import { Sparkles, Wand2 } from "lucide-react";

interface GeneratorFormProps {
  onGenerate: (config: ChatbotConfig, systemPrompt: string) => void;
}

export const GeneratorForm = ({ onGenerate }: GeneratorFormProps) => {
  const [config, setConfig] = useState<ChatbotConfig>({
    name: "",
    domain: "",
    behaviorPrompt: "",
    tone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const systemPrompt = generateSystemPrompt(config);
    onGenerate({ ...config, systemPrompt }, systemPrompt);
  };

  const tonePresets = [
    { label: "Professional", value: "Professional, formal, and business-like" },
    { label: "Friendly", value: "Warm, friendly, and conversational" },
    { label: "Technical", value: "Technical, precise, and detailed" },
    { label: "Casual", value: "Casual, relaxed, and approachable" },
  ];

  return (
    <Card variant="glass" className="w-full">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Wand2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle>Create Your AI Chatbot</CardTitle>
            <CardDescription>Configure your custom AI assistant</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Chatbot Name</Label>
              <Input
                id="name"
                placeholder="e.g., Support Assistant"
                value={config.name}
                onChange={(e) => setConfig({ ...config, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="domain">Website / Business Domain</Label>
              <Input
                id="domain"
                placeholder="e.g., E-commerce Store"
                value={config.domain}
                onChange={(e) => setConfig({ ...config, domain: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="behavior">Detailed Behavior Prompt</Label>
            <Textarea
              id="behavior"
              placeholder="Describe what your chatbot should know and how it should behave. Include key information about your business, products, services, FAQs, etc."
              value={config.behaviorPrompt}
              onChange={(e) => setConfig({ ...config, behaviorPrompt: e.target.value })}
              className="min-h-[160px]"
              required
            />
          </div>

          <div className="space-y-3">
            <Label>Preferred Tone</Label>
            <div className="flex flex-wrap gap-2">
              {tonePresets.map((preset) => (
                <Button
                  key={preset.label}
                  type="button"
                  variant={config.tone === preset.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setConfig({ ...config, tone: preset.value })}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
            <Input
              placeholder="Or enter a custom tone..."
              value={config.tone}
              onChange={(e) => setConfig({ ...config, tone: e.target.value })}
            />
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full">
            <Sparkles className="w-5 h-5" />
            Generate AI Chatbot
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
