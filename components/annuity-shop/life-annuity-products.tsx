"use client";

import { useState } from "react";
import { BarChart3, TrendingUp, Shield } from "lucide-react";
import { ProductCard, SliderField, DateSelector, ToggleField } from "./product-card";

export function LifeAnnuityProducts() {
  // CPI-Linked state
  const [cpiSpouse, setCpiSpouse] = useState(75);
  const [cpiGuarantee, setCpiGuarantee] = useState(5);
  const [cpi13thCheque, setCpi13thCheque] = useState(false);

  // Fixed Escalation state
  const [fixedEscalation, setFixedEscalation] = useState(5);
  const [fixedSpouse, setFixedSpouse] = useState(75);
  const [fixedGuarantee, setFixedGuarantee] = useState(5);
  const [fixed13thCheque, setFixed13thCheque] = useState(false);

  // With-Profit state
  const [profitSpouse, setProfitSpouse] = useState(75);
  const [profitGuarantee, setProfitGuarantee] = useState(5);
  const [profit13thCheque, setProfit13thCheque] = useState(false);
  const [profitBalanced, setProfitBalanced] = useState(true);
  const [profitStable, setProfitStable] = useState(true);
  const [profitAggressive, setProfitAggressive] = useState(false);

  // Level state
  const [levelSpouse, setLevelSpouse] = useState(75);
  const [levelGuarantee, setLevelGuarantee] = useState(5);
  const [level13thCheque, setLevel13thCheque] = useState(false);

  return (
    <div className="space-y-4">
      {/* Product 1: CPI-Linked */}
      <ProductCard
        icon={<BarChart3 className="w-7 h-7 text-purple-600" strokeWidth={2} />}
        iconBgColor="bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900 dark:to-purple-800"
        title="CPI-Linked Life Annuity"
        description="Income increases annually in line with official Stats SA CPI to protect purchasing power"
        noteContent={
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <strong className="font-semibold">Note:</strong> Increases are linked to official CPI published by Stats SA.
          </p>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <SliderField
              label="Spouse Continuation"
              value={cpiSpouse}
              onChange={setCpiSpouse}
              min={0}
              max={100}
              formatValue={(v) => `${v}%`}
            />
            <SliderField
              label="Guarantee Period"
              value={cpiGuarantee}
              onChange={setCpiGuarantee}
              min={0}
              max={10}
              formatValue={(v) => `${v} years`}
            />
          </div>
          <div className="space-y-6">
            <DateSelector />
            <ToggleField
              label="13th Cheque"
              checked={cpi13thCheque}
              onCheckedChange={setCpi13thCheque}
            />
          </div>
        </div>
      </ProductCard>

      {/* Product 2: Fixed Escalation */}
      <ProductCard
        icon={<TrendingUp className="w-7 h-7 text-blue-600" strokeWidth={2} />}
        iconBgColor="bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800"
        title="Fixed Escalation Life Annuity"
        description="Income increases by a fixed percentage each year (1-10%) providing predictable growth"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <SliderField
              label="Annual Escalation Rate"
              value={fixedEscalation}
              onChange={setFixedEscalation}
              min={1}
              max={10}
              formatValue={(v) => `${v}%`}
            />
            <SliderField
              label="Spouse Continuation"
              value={fixedSpouse}
              onChange={setFixedSpouse}
              min={0}
              max={100}
              formatValue={(v) => `${v}%`}
            />
            <SliderField
              label="Guarantee Period"
              value={fixedGuarantee}
              onChange={setFixedGuarantee}
              min={0}
              max={10}
              formatValue={(v) => `${v} years`}
            />
          </div>
          <div className="space-y-6">
            <DateSelector />
            <ToggleField
              label="13th Cheque"
              checked={fixed13thCheque}
              onCheckedChange={setFixed13thCheque}
            />
          </div>
        </div>
      </ProductCard>

      {/* Product 3: With-Profit */}
      <ProductCard
        icon={<TrendingUp className="w-7 h-7 text-green-600" strokeWidth={2} />}
        iconBgColor="bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900 dark:to-green-800"
        title="With-Profit Life Annuity"
        description="Income linked to portfolio performance with declared annual bonuses"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-3">Eligible Portfolios</label>
              <div className="space-y-2 bg-card p-4 rounded-xl border">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={profitBalanced}
                    onChange={(e) => setProfitBalanced(e.target.checked)}
                    className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm">Balanced Portfolio</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={profitStable}
                    onChange={(e) => setProfitStable(e.target.checked)}
                    className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm">Stable Growth Portfolio</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={profitAggressive}
                    onChange={(e) => setProfitAggressive(e.target.checked)}
                    className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm">Aggressive Growth Portfolio</span>
                </label>
              </div>
              <p className="text-xs mt-2 text-muted-foreground">Select portfolios with clear, published increase rules</p>
            </div>

            <SliderField
              label="Spouse Continuation"
              value={profitSpouse}
              onChange={setProfitSpouse}
              min={0}
              max={100}
              formatValue={(v) => `${v}%`}
            />
            <SliderField
              label="Guarantee Period"
              value={profitGuarantee}
              onChange={setProfitGuarantee}
              min={0}
              max={10}
              formatValue={(v) => `${v} years`}
            />
          </div>
          <div className="space-y-6">
            <DateSelector />
            <ToggleField
              label="13th Cheque"
              checked={profit13thCheque}
              onCheckedChange={setProfit13thCheque}
            />
          </div>
        </div>
      </ProductCard>

      {/* Product 4: Level */}
      <ProductCard
        icon={<Shield className="w-7 h-7 text-amber-600" strokeWidth={2} />}
        iconBgColor="bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900 dark:to-amber-800"
        title="Level Life Annuity"
        description="Highest initial income with no annual increases - stays constant throughout"
        noteContent={
          <p className="text-sm text-amber-900 dark:text-amber-100">
            <strong className="font-semibold">Note:</strong> Level annuities provide the highest initial income but do not increase. Only enable if trustees allow this option for members prioritizing maximum starting income.
          </p>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <SliderField
              label="Spouse Continuation"
              value={levelSpouse}
              onChange={setLevelSpouse}
              min={0}
              max={100}
              formatValue={(v) => `${v}%`}
            />
            <SliderField
              label="Guarantee Period"
              value={levelGuarantee}
              onChange={setLevelGuarantee}
              min={0}
              max={10}
              formatValue={(v) => `${v} years`}
            />
          </div>
          <div className="space-y-6">
            <ToggleField
              label="13th Cheque"
              checked={level13thCheque}
              onCheckedChange={setLevel13thCheque}
            />
            <div className="bg-muted border rounded-xl p-4">
              <p className="text-sm text-muted-foreground">
                <strong className="font-semibold">No annual increase:</strong> Level annuities maintain the same payment amount throughout.
              </p>
            </div>
          </div>
        </div>
      </ProductCard>
    </div>
  );
}
