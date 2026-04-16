import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { GeneratorForm } from "@/components/GeneratorForm";
import { ChatInterface } from "@/components/ChatInterface";
import { ExportSection } from "@/components/ExportSection";
import { ChatbotConfig } from "@/lib/chatbot";

const Generator = () => {
  const [generatedConfig, setGeneratedConfig] = useState<ChatbotConfig | null>(null);
  const [systemPrompt, setSystemPrompt] = useState("");

  const handleGenerate = (config: ChatbotConfig, prompt: string) => {
    setGeneratedConfig(config);
    setSystemPrompt(prompt);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Chatbot Generator</h1>
            <p className="text-muted-foreground">Create your custom AI chatbot in minutes</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-8">
              <GeneratorForm onGenerate={handleGenerate} />
              {generatedConfig && <ExportSection config={generatedConfig} systemPrompt={systemPrompt} />}
            </div>
            <div className="lg:sticky lg:top-24 h-[600px]">
              {generatedConfig ? (
                <ChatInterface config={generatedConfig} systemPrompt={systemPrompt} />
              ) : (
                <div className="h-full rounded-xl border border-dashed border-border flex items-center justify-center bg-card/30">
                  <p className="text-muted-foreground">Generate a chatbot to see the preview</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Generator;
