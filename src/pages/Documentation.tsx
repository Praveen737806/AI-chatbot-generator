import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import architectureImg from "@/assets/system-architecture.png";

const Documentation = () => {
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Print-only styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print-content { 
            padding: 20px !important;
            color: black !important;
          }
          .print-content h1, .print-content h2, .print-content h3 { 
            color: black !important; 
          }
          .print-content p, .print-content li, .print-content td { 
            color: #333 !important; 
          }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background: #f5f5f5; }
        }
      `}</style>

      {/* Export Button - Hidden in print */}
      <div className="no-print fixed top-4 right-4 z-50">
        <Button onClick={handleExportPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Export as PDF
        </Button>
      </div>

      {/* Back Button - Hidden in print */}
      <div className="no-print fixed top-4 left-4 z-50">
        <Button variant="outline" onClick={() => window.history.back()}>
          ← Back
        </Button>
      </div>

      {/* Document Content */}
      <div className="print-content container mx-auto px-4 py-16 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 border-b border-border pb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileText className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">PromptBot</h1>
          <p className="text-xl text-muted-foreground">AI Chatbot Generator - Project Documentation</p>
        </div>

        {/* Project Description */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            1. Project Description
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            <strong>PromptBot</strong> is a web-based platform that enables users to create domain-specific 
            AI chatbots through prompt engineering. Users define chatbot identity, domain expertise, and 
            behavioral rules—the system generates intelligent assistants that can reason within their 
            specified context.
          </p>
          <div className="bg-secondary/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">Key Features:</h4>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>AI-powered natural language understanding with reasoning</li>
              <li>Instant chatbot setup in minutes</li>
              <li>Simple embed code for any website</li>
              <li>Domain-specific context management</li>
              <li>Real-time streaming responses</li>
            </ul>
          </div>
        </section>

        {/* System Model */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            2. System Model / Architecture
          </h2>
          
          <div className="mb-6">
            <h4 className="font-semibold text-foreground mb-4">4.1 Architecture Overview:</h4>
            <div className="bg-card border border-border rounded-lg p-4">
              <img src={architectureImg} alt="PromptBot System Architecture Diagram showing Frontend, Backend, and AI Gateway layers" className="w-full rounded" />
              <div className="mt-3 flex justify-center no-print">
                <a href={architectureImg} download="PromptBot-System-Architecture.png">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Download Architecture Diagram (PNG)
                  </Button>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-secondary/30 p-6 rounded-lg mb-6">
            <h4 className="font-semibold text-foreground mb-4">System Components:</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded border border-border">
                <h5 className="font-semibold text-primary mb-2">Frontend</h5>
                <p className="text-sm text-muted-foreground">React + Vite + TypeScript</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• User Interface</li>
                  <li>• Generator Form</li>
                  <li>• Chat Interface</li>
                  <li>• Export Panel</li>
                </ul>
              </div>
              <div className="bg-card p-4 rounded border border-border">
                <h5 className="font-semibold text-primary mb-2">Backend</h5>
                <p className="text-sm text-muted-foreground">Supabase Cloud (Edge Functions)</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• API Endpoints</li>
                  <li>• System Prompt Builder</li>
                  <li>• Request Handling</li>
                  <li>• Response Streaming</li>
                </ul>
              </div>
              <div className="bg-card p-4 rounded border border-border">
                <h5 className="font-semibold text-primary mb-2">AI Gateway</h5>
                <p className="text-sm text-muted-foreground">Gemini 2.5 Flash LLM</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• Natural Language Processing</li>
                  <li>• Context Understanding</li>
                  <li>• Response Generation</li>
                  <li>• Streaming Output</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <h4 className="font-semibold text-foreground mb-3">Data Flow:</h4>
            <div className="bg-card p-4 rounded border border-border text-sm font-mono text-muted-foreground">
              User Input → Generator Form → System Prompt Builder → Chat Interface<br/>
              ↓<br/>
              API Request → Edge Function → AI Gateway (Gemini LLM)<br/>
              ↓<br/>
              SSE Streaming Response → Edge Function → Chat Interface → User Display
            </div>
          </div>
        </section>

        {/* User Interaction */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            3. User Interaction Flow
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">1</div>
              <div>
                <h4 className="font-semibold text-foreground">Configure Chatbot</h4>
                <p className="text-sm text-muted-foreground">User enters chatbot name, domain, behavior prompt, and selects tone</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">2</div>
              <div>
                <h4 className="font-semibold text-foreground">Generate System Prompt</h4>
                <p className="text-sm text-muted-foreground">System automatically generates optimized prompt with identity rules and domain context</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">3</div>
              <div>
                <h4 className="font-semibold text-foreground">Test in Live Preview</h4>
                <p className="text-sm text-muted-foreground">Real-time chat interface with streaming responses for testing</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">4</div>
              <div>
                <h4 className="font-semibold text-foreground">Export & Deploy</h4>
                <p className="text-sm text-muted-foreground">Copy embed code or API configuration to integrate into any website</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Design */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            4. Interactive Design Components
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-secondary">
                  <th className="border border-border p-3 text-left text-foreground">Component</th>
                  <th className="border border-border p-3 text-left text-foreground">Purpose</th>
                  <th className="border border-border p-3 text-left text-foreground">Key Features</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr>
                  <td className="border border-border p-3 font-medium">Generator Form</td>
                  <td className="border border-border p-3">Configure chatbot parameters</td>
                  <td className="border border-border p-3">Name input, domain field, behavior prompt textarea, tone selector</td>
                </tr>
                <tr className="bg-secondary/20">
                  <td className="border border-border p-3 font-medium">Chat Interface</td>
                  <td className="border border-border p-3">Test conversations</td>
                  <td className="border border-border p-3">Streaming responses, typing indicator, message history, clear chat</td>
                </tr>
                <tr>
                  <td className="border border-border p-3 font-medium">Export Section</td>
                  <td className="border border-border p-3">Deploy chatbot</td>
                  <td className="border border-border p-3">Embed code generator, API config, system prompt display</td>
                </tr>
                <tr className="bg-secondary/20">
                  <td className="border border-border p-3 font-medium">Demo Page</td>
                  <td className="border border-border p-3">Showcase capability</td>
                  <td className="border border-border p-3">Pre-configured RIT Canteen example with full menu data</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Experimental Design */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            5. Experimental Design
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-secondary">
                  <th className="border border-border p-3 text-left text-foreground">Experiment</th>
                  <th className="border border-border p-3 text-left text-foreground">Variables</th>
                  <th className="border border-border p-3 text-left text-foreground">Metrics</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr>
                  <td className="border border-border p-3 font-medium">Domain Accuracy Test</td>
                  <td className="border border-border p-3">System prompt detail level (minimal, moderate, detailed)</td>
                  <td className="border border-border p-3">Correct response rate (%)</td>
                </tr>
                <tr className="bg-secondary/20">
                  <td className="border border-border p-3 font-medium">Response Quality Test</td>
                  <td className="border border-border p-3">Tone settings (formal, casual, professional)</td>
                  <td className="border border-border p-3">User satisfaction score (1-5)</td>
                </tr>
                <tr>
                  <td className="border border-border p-3 font-medium">Fallback Handling Test</td>
                  <td className="border border-border p-3">Out-of-scope query types</td>
                  <td className="border border-border p-3">Graceful redirect rate (%)</td>
                </tr>
                <tr className="bg-secondary/20">
                  <td className="border border-border p-3 font-medium">Latency Performance Test</td>
                  <td className="border border-border p-3">Message length (short, medium, long)</td>
                  <td className="border border-border p-3">Time-to-first-token (ms)</td>
                </tr>
                <tr>
                  <td className="border border-border p-3 font-medium">Context Retention Test</td>
                  <td className="border border-border p-3">Conversation length (5, 10, 20 turns)</td>
                  <td className="border border-border p-3">Context accuracy (%)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b border-border pb-2">
            6. Technology Stack
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-secondary/30 p-4 rounded-lg">
              <h4 className="font-semibold text-foreground mb-3">Frontend Technologies</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><strong>React 18</strong> - UI component library</li>
                <li><strong>TypeScript</strong> - Type-safe JavaScript</li>
                <li><strong>Vite</strong> - Build tool & dev server</li>
                <li><strong>Tailwind CSS</strong> - Utility-first styling</li>
                <li><strong>shadcn/ui</strong> - Component system</li>
                <li><strong>React Router</strong> - Client-side routing</li>
              </ul>
            </div>
            <div className="bg-secondary/30 p-4 rounded-lg">
              <h4 className="font-semibold text-foreground mb-3">Backend Technologies</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><strong>Deno</strong> - Edge function runtime</li>
                <li><strong>Supabase Cloud</strong> - Backend infrastructure</li>
                <li><strong>Gemini 2.5 Flash</strong> - LLM for chat</li>
                <li><strong>Server-Sent Events</strong> - Response streaming</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pt-8 border-t border-border text-sm text-muted-foreground">
          <p>PromptBot - AI Chatbot Generator</p>
          <p className="mt-1">Project Documentation • {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
};

export default Documentation;
