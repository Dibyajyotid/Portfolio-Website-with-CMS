"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface UpdateFieldModalProps {
  open: boolean;
  onClose: () => void;
  field: string;
  value?: string;
  onSave: (newValue: string) => void;
}

export function UpdateFieldModal({ open, onClose, field, value, onSave }: UpdateFieldModalProps) {
  const [newValue, setNewValue] = useState(value || "");

  const handleSave = () => {
    onSave(newValue);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update {field}</DialogTitle>
        </DialogHeader>
        <Input value={newValue} onChange={(e) => setNewValue(e.target.value)} />
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
