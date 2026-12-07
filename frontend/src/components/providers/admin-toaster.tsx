"use client";

import {
  AlertTriangle,
  Check,
  CircleAlert,
  Info,
  LoaderCircle,
} from "lucide-react";
import { Toaster, toast } from "sonner";

export function AdminToaster() {
  return (
    <Toaster
      theme="light"
      position="top-center"
      closeButton
      expand={false}
      richColors={false}
      visibleToasts={1}
      gap={0}
      offset={20}
      duration={3800}
      className="admin-toaster"
      style={{ ["--gap" as string]: "0px" }}
      icons={{
        success: <Check className="size-4 stroke-[2.5] text-[#16a34a]" />,
        info: <Info className="size-4 stroke-[2.25] text-[#4f6ef7]" />,
        warning: (
          <AlertTriangle className="size-4 stroke-[2.25] text-[#e09700]" />
        ),
        error: <CircleAlert className="size-4 stroke-[2.25] text-[#e14b57]" />,
        loading: (
          <LoaderCircle className="size-4 animate-spin text-[#4f6ef7]" />
        ),
      }}
      toastOptions={{
        classNames: {
          toast:
            "admin-toast group flex w-[min(100%,22rem)] items-center gap-2.5 rounded-md border px-3.5 py-2 pr-9 shadow-[0_10px_24px_rgb(15_39_66/0.12)]",
          title: "admin-toast__title text-[0.95rem] font-bold leading-none",
          description:
            "admin-toast__description mt-0.5 text-[0.84rem] font-medium leading-tight",
          icon: "admin-toast__icon shrink-0",
          closeButton:
            "admin-toast__close !border-0 !bg-transparent !right-2.5 !top-1/2 !left-auto !-translate-y-1/2",
        },
      }}
    />
  );
}

type ToastMessage = string;

function showToast(
  type: "success" | "info" | "warning" | "error",
  title: string,
  message: ToastMessage,
) {
  toast.dismiss();
  return toast[type](title, { description: message, id: "admin-toast" });
}

export const adminToast = {
  success(message: ToastMessage) {
    return showToast("success", "Success", message);
  },
  info(message: ToastMessage) {
    return showToast("info", "Info", message);
  },
  warning(message: ToastMessage) {
    return showToast("warning", "Warning", message);
  },
  error(message: ToastMessage) {
    return showToast("error", "Error", message);
  },
  message(message: ToastMessage) {
    return showToast("info", "Info", message);
  },
};
