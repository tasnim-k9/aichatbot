import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Download, Chrome, Globe, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { trackDownload } from "./Analytics";

export function HeroSection() {
  const handleChromeDownload = () => {
    trackDownload('chrome');
    // In a real app, this would link to Chrome Web Store
    window.open('https://chrome.google.com/webstore', '_blank');
  };

  const handleFirefoxDownload = () => {
    trackDownload('firefox');
    // In a real app, this would link to Firefox Add-ons
    window.open('https://addons.mozilla.org', '_blank');
  };

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="w-fit">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Screen Analysis Tool
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Analyze Any Screen
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                {" "}Right in Your Browser
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Solexity AI analyzes webpage content and lets you search selected text instantly. 
              Get context-aware answers and insights about what you're viewing with just a click.
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-medium">Download for your browser:</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="flex-1 sm:flex-initial h-14 px-8 bg-[#4285F4] hover:bg-[#3367D6] text-white border-0"
                onClick={handleChromeDownload}
              >
                <Chrome className="w-6 h-6 mr-3" />
                <span className="text-lg">Add to Chrome</span>
                <Download className="w-5 h-5 ml-3" />
              </Button>
              <Button 
                size="lg" 
                className="flex-1 sm:flex-initial h-14 px-8 bg-[#FF7139] hover:bg-[#E55A2B] text-white border-0"
                onClick={handleFirefoxDownload}
              >
                <Globe className="w-6 h-6 mr-3" />
                <span className="text-lg">Add to Firefox</span>
                <Download className="w-5 h-5 ml-3" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Free to install • Works on all major websites • No account required
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1706778573754-e52010c13b97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGFzc2lzdGFudCUyMGJyb3dzZXIlMjBleHRlbnNpb258ZW58MXx8fHwxNzU1OTQ1MjA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Solexity AI Browser Extension Interface"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
          
          {/* Floating elements */}
          <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}