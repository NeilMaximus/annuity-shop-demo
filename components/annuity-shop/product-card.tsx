"use client";

import { ReactNode, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  icon: ReactNode;
  iconBgColor: string;
  title: string;
  description: string;
  children?: ReactNode;
  noteContent?: ReactNode;
}

export function ProductCard({
  icon,
  iconBgColor,
  title,
  description,
  children,
  noteContent,
}: ProductCardProps) {
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <Card className="transition-all hover:border-primary hover:shadow-md">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-5 flex-1">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0", iconBgColor)}>
              {icon}
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold mb-1">{title}</h4>
              <p className="text-base text-muted-foreground">{description}</p>
            </div>
          </div>
          <Switch
            checked={isEnabled}
            onCheckedChange={setIsEnabled}
            className="ml-6"
          />
        </div>
      </div>

      {/* Expandable Configuration */}
      {isEnabled && (
        <div className="border-t bg-muted/50">
          <div className="p-6">
            {noteContent && (
              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
                {noteContent}
              </div>
            )}
            {children}
          </div>
        </div>
      )}
    </Card>
  );
}

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  formatValue?: (value: number) => string;
}

export function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  formatValue = (v) => `${v}`,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <Label className="text-sm font-semibold">{label}</Label>
        <span className="text-sm font-bold text-primary">{formatValue(value)}</span>
      </div>
      <Slider
        value={value}
        onValueChange={onChange}
        min={min}
        max={max}
        step={step}
      />
      <div className="flex justify-between text-xs mt-2 text-muted-foreground">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
}

interface DateSelectorProps {
  dayValue?: number;
  monthValue?: string;
  onDayChange?: (value: string) => void;
  onMonthChange?: (value: string) => void;
}

export function DateSelector({
  dayValue = 1,
  monthValue = "March",
  onDayChange,
  onMonthChange,
}: DateSelectorProps) {
  return (
    <div>
      <Label className="block text-sm font-semibold mb-3">Annual Increase Date</Label>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs mb-1.5 block font-medium text-muted-foreground">Day</Label>
          <Select value={dayValue.toString()} onChange={(e) => onDayChange?.(e.target.value)}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label className="text-xs mb-1.5 block font-medium text-muted-foreground">Month</Label>
          <Select value={monthValue} onChange={(e) => onMonthChange?.(e.target.value)}>
            {[
              "January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December"
            ].map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function ToggleField({ label, checked, onCheckedChange }: ToggleFieldProps) {
  return (
    <div className="flex items-center justify-between py-2.5 px-3.5 bg-card rounded-lg border shadow-sm">
      <Label className="text-sm font-medium">{label}</Label>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
