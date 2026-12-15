import { Button } from "@/components/ui/button";
import MobileSelect from "@/components/MobileSelect";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";

export default function FilterBar({ filters, onFilterChange, onReset }) {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: "match", label: "Best Fit" },
    { value: "apr", label: "Lowest APR" },
    { value: "amount", label: "Highest Loan Amount" },
    { value: "funding", label: "Fastest Funding" },
    { value: "approval", label: "Broadest Eligibility" },
  ];

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Sort By</Label>
        <MobileSelect
          value={filters.sortBy}
          onValueChange={(value) => onFilterChange("sortBy", value)}
          placeholder="Select sort option"
          options={sortOptions}
        />
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Works with low or no credit</Label>
        <div className="flex gap-2">
          <Button
            variant={filters.lowCreditOnly ? "default" : "outline"}
            size="sm"
            onClick={() => onFilterChange("lowCreditOnly", true)}
          >
            Only these
          </Button>
          <Button
            variant={!filters.lowCreditOnly ? "default" : "outline"}
            size="sm"
            onClick={() => onFilterChange("lowCreditOnly", false)}
          >
            Show all
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Promo Offers Only</Label>
        <div className="flex gap-2">
          <Button
            variant={filters.promoOnly ? "default" : "outline"}
            size="sm"
            onClick={() => onFilterChange("promoOnly", true)}
          >
            Yes
          </Button>
          <Button
            variant={!filters.promoOnly ? "default" : "outline"}
            size="sm"
            onClick={() => onFilterChange("promoOnly", false)}
          >
            No
          </Button>
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={onReset}>
        <X className="w-4 h-4 mr-2" />
        Reset Filters
      </Button>
    </div>
  );

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden md:flex items-center gap-4 bg-card rounded-xl p-4 border">
        <MobileSelect
          value={filters.sortBy}
          onValueChange={(value) => onFilterChange("sortBy", value)}
          placeholder="Sort by"
          options={sortOptions}
          triggerClassName="w-[180px]"
        />

        <Button
          variant={filters.lowCreditOnly ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("lowCreditOnly", !filters.lowCreditOnly)}
        >
          Low or no credit OK
        </Button>

        <Button
          variant={filters.promoOnly ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("promoOnly", !filters.promoOnly)}
        >
          Promo Only
        </Button>

        <Button variant="ghost" size="sm" onClick={onReset}>
          <X className="w-4 h-4 mr-1" />
          Reset
        </Button>
      </div>

      {/* Mobile Filters */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters & Sort{filters.lowCreditOnly ? " · Low credit OK" : ""}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[60vh]">
            <SheetHeader>
              <SheetTitle>Filter Options</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}