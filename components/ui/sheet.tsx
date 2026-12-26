"use client";

import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { returnFocus } from "@/lib/focus";
import { CloseIcon } from "./icons";

const SIDES = {
  right: "drawer-right inset-y-0 right-0 w-full max-w-md",
  left: "drawer-left inset-y-0 left-0 w-[86%] max-w-sm",
  bottom: "sheet-bottom inset-x-0 bottom-0 max-h-[88dvh] rounded-t-3xl",
} as const;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  side: keyof typeof SIDES;
  children: ReactNode;
  footer?: ReactNode;
}

/** Drawer and bottom sheet built on Radix Dialog: focus trap, Escape and scroll lock. */
export function Sheet({ open, onOpenChange, title, side, children, footer }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-deep/55" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={returnFocus}
          className={`fixed z-50 flex flex-col bg-porcelain shadow-2xl ${SIDES[side]}`}
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <Dialog.Title className="display text-2xl">{title}</Dialog.Title>
            <Dialog.Close className="icon-btn -mr-2" aria-label="Close">
              <CloseIcon />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">{children}</div>
          {footer && <div className="border-t border-line bg-white px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
