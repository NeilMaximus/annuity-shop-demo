import { Button } from "@/components/ui/button";

export function SaveBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-2xl">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-muted-foreground">Unsaved changes</span>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            Discard Changes
          </Button>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
            Preview Changes
          </Button>
          <Button>
            Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
}
