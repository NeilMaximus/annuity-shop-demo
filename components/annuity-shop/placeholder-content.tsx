import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface PlaceholderContentProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function PlaceholderContent({ icon, title, description }: PlaceholderContentProps) {
  return (
    <Card>
      <CardContent className="p-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-base max-w-md mx-auto text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
