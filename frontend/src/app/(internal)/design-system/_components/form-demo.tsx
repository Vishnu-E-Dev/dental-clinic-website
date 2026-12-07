"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function FormDemo() {
  return (
    <div className="grid max-w-2xl gap-5">
      <div className="space-y-2">
        <Label htmlFor="full-name">Full name</Label>
        <Input id="full-name" name="full-name" placeholder="Enter your full name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="treatment">Preferred treatment</Label>
        <Select defaultValue="consultation">
          <SelectTrigger id="treatment" className="h-11 w-full">
            <SelectValue placeholder="Select a treatment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="consultation">Consultation</SelectItem>
            <SelectItem value="cleaning">Cleaning</SelectItem>
            <SelectItem value="implants">Implants</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" name="notes" placeholder="Share any concerns" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="invalid-email">Email (error state)</Label>
        <Input
          id="invalid-email"
          name="invalid-email"
          aria-invalid
          defaultValue="invalid@"
          placeholder="you@example.com"
        />
        <p className="text-small text-destructive">
          Enter a valid email address.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="consent" />
        <Label htmlFor="consent">
          I agree to be contacted about my appointment.
        </Label>
      </div>
    </div>
  );
}
