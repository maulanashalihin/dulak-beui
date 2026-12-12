// @ts-nocheck
import type { ReactNode } from "react";
import { Input } from "@/components/motion/input";

/** beUI-backed field: label + animated input + inline validation error. */
export default function Field({
  id,
  label,
  error,
  leftIcon,
  rightIcon,
  ...rest
}: {
  id: string;
  label: string;
  error?: unknown;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  [key: string]: unknown;
}) {
  const message =
    typeof error === "string" ? error : error ? String(error) : undefined;
  // @ts-expect-error — passthrough input props (type, value, onChange, ...)
  return (
    <div className="mb-4">
      <Input
        id={id}
        label={label}
        error={message}
        reserveErrorLine
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        {...rest}
      />
    </div>
  );
}
