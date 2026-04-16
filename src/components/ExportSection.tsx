import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChatbotConfig, generateEmbedCode } from "@/lib/chatbot";
import { Copy, Check, Code, FileText, Settings } from "lucide-react";
import { toast } from "sonner";

interface ExportSectionProps {
  config: ChatbotConfig;
  systemPrompt: string;
}

export const ExportSection = ({ config, systemPrompt }: ExportSectionProps) => {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const embedCode = generateEmbedCode(config);

  const copyToClipboard = async (text: string, tabId: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedTab(tabId);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const integrationGuide = `# Integration Guide for ${config.name}

## Step 1: Copy the Embed Script

Copy the embed code from the "Embed Code" tab above.

## Step 2: Add to Your Website

### HTML / Static Websites
1. Open your HTML file
2. Paste the script just before the closing </body> tag
3. Save and refresh your page

\`\`\`html
<!DOCTYPE html>
<html>
<head>...</head>
<body>
  <!-- Your content -->
  
  <!-- Paste embed code here -->
  ${embedCode}
</body>
</html>
\`\`\`

### React / Next.js
1. Add the script to your _document.js or layout component
2. Or use a useEffect hook to load the script dynamically

\`\`\`jsx
useEffect(() => {
  const script = document.createElement('script');
  script.src = 'https://your-domain.com/chatbot-widget.js';
  script.async = true;
  document.body.appendChild(script);
}, []);
\`\`\`

### Vue / Angular
1. Add the script to your index.html
2. Or load dynamically in your app component

### WordPress
1. Go to Appearance → Theme Editor
2. Open footer.php or header.php
3. Paste the embed code before </body>
4. Save changes

## Step 3: Customize (Optional)

You can customize the chatbot appearance by adding these data attributes:

\`\`\`html
<script
  data-position="bottom-right"
  data-theme="dark"
  data-primary-color="#06b6d4"
  data-language="en"
>
\`\`\`

## Step 4: Test

1. Open your website in a browser
2. Look for the chat widget icon
3. Click to open and test the chatbot
4. Verify responses are working correctly

## Troubleshooting

- **Widget not appearing?** Check browser console for errors
- **Styling issues?** Ensure no CSS conflicts with .chatbot-widget class
- **Not responding?** Verify API configuration is correct

## Support

For help, contact support@your-domain.com
`;

  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="w-5 h-5 text-primary" />
          Export & Integration
        </CardTitle>
        <CardDescription>
          Get your chatbot ready for deployment
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="embed" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="embed" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              Embed Code
            </TabsTrigger>
            <TabsTrigger value="prompt" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              System Prompt
            </TabsTrigger>
            <TabsTrigger value="guide" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Integration Guide
            </TabsTrigger>
          </TabsList>

          <TabsContent value="embed" className="space-y-4">
            <div className="relative">
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm font-mono">
                <code>{embedCode}</code>
              </pre>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => copyToClipboard(embedCode, "embed")}
              >
                {copiedTab === "embed" ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="prompt" className="space-y-4">
            <div className="relative">
              <Textarea
                value={systemPrompt}
                readOnly
                className="min-h-[300px] font-mono text-sm"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => copyToClipboard(systemPrompt, "prompt")}
              >
                {copiedTab === "prompt" ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="guide" className="space-y-4">
            <div className="relative">
              <div className="bg-secondary p-6 rounded-lg overflow-y-auto max-h-[500px] prose prose-invert prose-sm max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-foreground font-sans">
                  {integrationGuide}
                </pre>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => copyToClipboard(integrationGuide, "guide")}
              >
                {copiedTab === "guide" ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
