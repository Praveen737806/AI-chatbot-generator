import { Navbar } from "@/components/Navbar";
import { ChatInterface } from "@/components/ChatInterface";
import { ExportSection } from "@/components/ExportSection";
import { DEMO_CHATBOT_CONFIG, generateSystemPrompt } from "@/lib/chatbot";

const Demo = () => {
  const systemPrompt = generateSystemPrompt(DEMO_CHATBOT_CONFIG);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Demo: College Canteen Chatbot</h1>
            <p className="text-muted-foreground">Try asking anything about the RIT Canteen ordering system</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="h-[600px]">
              <ChatInterface config={DEMO_CHATBOT_CONFIG} systemPrompt={systemPrompt} />
            </div>
            <div>
              <ExportSection config={DEMO_CHATBOT_CONFIG} systemPrompt={systemPrompt} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
