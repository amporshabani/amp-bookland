"use client";

import { useState, ReactNode } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";

interface ConfirmDeleteDialogProps {
  children: ReactNode; 
  title?: string;
  description?: string;
  onConfirm: () => void;
  isDeleting?: boolean;
}

export function ConfirmDeleteDialog({
  children,
  title = "آیا از حذف این آیتم مطمئن هستید؟",
  description = "این عملیات غیرقابل بازگشت است و داده‌ها به طور کامل پاک خواهند شد.",
  onConfirm,
  isDeleting = false,
}: ConfirmDeleteDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirm = async () => {
    await onConfirm();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="rounded-2xl p-5 sm:max-w-sm text-center" dir="rtl">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-sm sm:text-base font-bold text-foreground">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-row items-center justify-end gap-2 pt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            disabled={isDeleting}
            className="rounded-xl text-xs font-semibold"
          >
            انصراف
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleConfirm}
            disabled={isDeleting}
            className="gap-1.5 rounded-xl text-xs font-semibold"
          >
            {isDeleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            <span>حذف</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}