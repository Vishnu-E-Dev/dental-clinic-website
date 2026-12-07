import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FilterOption = {
  label: string;
  value: string;
};

type FilterDropdownProps = {
  label: string;
  placeholder?: string;
  options: FilterOption[];
  value?: string;
  onValueChange?: (value: string | null) => void;
  className?: string;
};

export function FilterDropdown({
  label,
  placeholder = "Filter",
  options,
  value,
  onValueChange,
  className,
}: FilterDropdownProps) {
  return (
    <div className={className}>
      <label className="sr-only" htmlFor={`filter-${label}`}>
        {label}
      </label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={`filter-${label}`} className="h-11 min-w-48">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
