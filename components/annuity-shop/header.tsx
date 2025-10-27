import { Shield } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card border-b">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* Logo */}
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-7 h-7 text-primary-foreground" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Annuity Shop</h1>
              <p className="text-sm mt-1 text-muted-foreground">Admin Configuration</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Sample Pension Fund</span>
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">AD</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
