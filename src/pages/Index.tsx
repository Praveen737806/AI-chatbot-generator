import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Bot, Sparkles, Zap, Code, MessageSquare, Shield } from "lucide-react";

const Index = () => {
  const features = [
    { icon: Bot, title: "AI-Powered", desc: "Natural language understanding with reasoning" },
    { icon: Zap, title: "Instant Setup", desc: "Generate your chatbot in minutes" },
    { icon: Code, title: "Easy Integration", desc: "Simple embed code for any website" },
    { icon: Shield, title: "Domain-Specific", desc: "Stays within your business context" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">AI-Powered Chatbot Generator</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Create Intelligent
              <span className="gradient-text block">AI Chatbots</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Build domain-specific AI assistants that understand your business and answer any question intelligently.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/generator">
                <Button variant="hero" size="xl">
                  <Sparkles className="w-5 h-5" />
                  Start Building
                </Button>
              </Link>
              <Link to="/demo">
                <Button variant="outline" size="xl">
                  <MessageSquare className="w-5 h-5" />
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card transition-colors animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
