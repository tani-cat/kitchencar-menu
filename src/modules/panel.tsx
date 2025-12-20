import type { SetStateAction, Dispatch } from "react";
import type { MenuItem } from "@/data";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

type PanelContentProps = {
  menuItem: MenuItem;
}

function BasePanelContent({ menuItem }: PanelContentProps) {
  return (
    <CardContent className={cn(menuItem.description ? "grid gap-2" : "flex items-center gap-2")}>
      <div className="flex justify-between w-full">
        <div className="pr-3">
          <div className="text-start lg:text-lg font-semibold">
            {menuItem.name}
          </div>
          {menuItem.description && (
            <div className="text-start text-muted-foreground text-xs lg:text-sm">
              {menuItem.description}
            </div>
          )}
        </div>
        <div className={cn(
          "text-end font-medium shrink-0 text-sm lg:text-base",
          menuItem.price > 0 ? "" : "text-red-500"
        )}>
          {menuItem.price.toLocaleString()}円
        </div>
      </div>
    </CardContent>
  );
}

type SinglePanelProps = {
  menuItem: MenuItem;
  selectedItem: string | Set<string> | null;
  setSelectedItem: (value: SetStateAction<string | null>) => void;
}

export function SinglePanel({ menuItem, selectedItem, setSelectedItem }: SinglePanelProps) {
  const selected = selectedItem === menuItem.id;
  return (
    <Card
      role="button"
      onClick={() => setSelectedItem((prev) => prev === menuItem.id ? null : menuItem.id)}
      className={cn(
        "cursor-pointer transition py-4 select-none",
        "hover:bg-green-50",
        selected
          ? "border-green-500 ring-2 ring-green-500 bg-green-50"
          : "border-border"
      )}
    >
      <BasePanelContent menuItem={menuItem} />      
    </Card>
  );
}

type MultiPanelProps = {
  menuItem: MenuItem;
  selectedItem: Set<string>;
  setSelectedItem: Dispatch<SetStateAction<Set<string>>>;
}

export function MultiPanel({ menuItem, selectedItem, setSelectedItem }: MultiPanelProps) {
  const selected = selectedItem.has(menuItem.id);
  return (
    <Card
      role="button"
      onClick={() => setSelectedItem((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(menuItem.id)) {
          newSet.delete(menuItem.id);
        } else {
          newSet.add(menuItem.id);
        }
        return newSet;
      })}
      className={cn(
        "cursor-pointer transition py-4 select-none",
        "hover:bg-green-50",
        selected
          ? "border-green-500 ring-2 ring-green-500 bg-green-50"
          : "border-border"
      )}
    >
      <BasePanelContent menuItem={menuItem} />      
    </Card>
  );
}
