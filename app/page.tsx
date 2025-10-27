"use client";

import { useState } from "react";
import { Plus, Calculator, Lock } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Header } from "@/components/annuity-shop/header";
import { SaveBar } from "@/components/annuity-shop/save-bar";
import { LifeAnnuityProducts } from "@/components/annuity-shop/life-annuity-products";
import { PlaceholderContent } from "@/components/annuity-shop/placeholder-content";

export default function Home() {
  const [activeTab, setActiveTab] = useState("life");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-8 pb-32">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="border-b">
              <TabsList className="h-auto p-0 bg-transparent w-full justify-start rounded-none">
                <TabsTrigger
                  value="life"
                  className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-4 py-4"
                >
                  Life Annuity Configuration
                </TabsTrigger>
                <TabsTrigger
                  value="living"
                  className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-4 py-4"
                >
                  Living Annuity Configuration
                </TabsTrigger>
                <TabsTrigger
                  value="fitscore"
                  className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-4 py-4"
                >
                  FitScore Weights
                </TabsTrigger>
                <TabsTrigger
                  value="guardrails"
                  className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-4 py-4"
                >
                  Guardrails & Defaults
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Life Annuity Configuration Tab */}
          <TabsContent value="life">
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">
                Life Annuity Configuration
              </h2>
              <p className="text-lg max-w-3xl text-muted-foreground">
                Configure life annuity products that provide guaranteed income for life. Set spouse protection levels, guarantee periods, and increase patterns to match your fund's strategy and member needs.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6">Select Products to Configure</h3>
              <LifeAnnuityProducts />
            </div>
          </TabsContent>

          {/* Living Annuity Configuration Tab */}
          <TabsContent value="living">
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">
                Living Annuity Configuration
              </h2>
              <p className="text-lg max-w-3xl text-muted-foreground">
                Configure living annuity options where members retain capital with flexible drawdown options. Set portfolio choices, service levels, and ensure compliance with FSCA drawdown limits.
              </p>
            </div>

            <PlaceholderContent
              icon={<Plus className="w-8 h-8 text-primary" />}
              title="Living Annuity Configuration Coming Soon"
              description="This section will allow you to configure in-fund living annuity options including service levels, portfolio choices, and drawdown rules."
            />
          </TabsContent>

          {/* FitScore Weights Tab */}
          <TabsContent value="fitscore">
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">
                FitScore Weights
              </h2>
              <p className="text-lg max-w-3xl text-muted-foreground">
                Configure how different factors contribute to the overall FitScore calculation. These weights determine which products are recommended to members based on their individual circumstances.
              </p>
            </div>

            <PlaceholderContent
              icon={<Calculator className="w-8 h-8 text-primary" />}
              title="FitScore Configuration Coming Soon"
              description="Define weights for income security, longevity protection, spouse protection, and flexibility factors."
            />
          </TabsContent>

          {/* Guardrails & Defaults Tab */}
          <TabsContent value="guardrails">
            <div className="mb-8">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">
                Guardrails & Defaults
              </h2>
              <p className="text-lg max-w-3xl text-muted-foreground">
                Set default values and boundaries for member choices. These settings help guide members toward suitable decisions while maintaining flexibility for individual circumstances.
              </p>
            </div>

            <PlaceholderContent
              icon={<Lock className="w-8 h-8 text-primary" />}
              title="Guardrails Configuration Coming Soon"
              description="Configure minimum/maximum values, default selections, and decision boundaries to protect member interests."
            />
          </TabsContent>
        </Tabs>
      </div>

      <SaveBar />
    </div>
  );
}
