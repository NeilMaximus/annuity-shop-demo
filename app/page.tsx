import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">
            Annuity Shop - Admin Configuration
          </h1>
          <p className="text-lg text-muted-foreground">
            Next.js with shadcn/ui initialized successfully!
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Setup Complete</CardTitle>
            <CardDescription>
              Your Next.js project with shadcn/ui is ready to use
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">What's included:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Next.js 16 with App Router</li>
                <li>TypeScript configuration</li>
                <li>Tailwind CSS v4</li>
                <li>shadcn/ui components (Button, Card, and more)</li>
                <li>Utility functions (cn helper)</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Next steps:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Run <code className="bg-muted px-1 py-0.5 rounded">npm run dev</code> to start the development server</li>
                <li>Your original HTML file is backed up in the <code className="bg-muted px-1 py-0.5 rounded">backup/</code> directory</li>
                <li>Start converting your HTML to React components</li>
                <li>Add more shadcn/ui components as needed</li>
              </ul>
            </div>

            <div className="flex gap-2 pt-4">
              <Button>Get Started</Button>
              <Button variant="outline">View Docs</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
