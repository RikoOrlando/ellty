import { useState } from "react";
import { Check } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/helpers";

const iconVariant = cva("transition-all w-5 h-5", {
  variants: {
    status: {
      check: "text-white",
      uncheck: "opacity-0 group-hover:opacity-100 text-[#E3E3E3]",
    },
  },
  defaultVariants: {
    status: "check",
  },
});

const buttonVariant = cva(
  "w-[25px] h-[25px] rounded-[6px] flex items-center justify-center transition-all  cursor-pointer active:outline-none active:ring-2 active:ring-blue-300 group",
  {
    variants: {
      status: {
        check: "bg-blue-press hover:bg-blue-press/80",
        uncheck:
          "hover:border-gray-border border border-solid border-gray-border/50",
      },
    },
    defaultVariants: {
      status: "check",
    },
  }
);
interface CheckboxProps {
  defaultChecked?: boolean;
  check?: boolean;
  onChange?: ({ name, value }: { name?: string; value: boolean }) => void;
  name?: string;
  id?: string;
}

export default function Checkbox({
  defaultChecked = false,
  check: checkprops,
  onChange,
  name,
  id,
}: CheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);
  const safeCheck = checkprops !== undefined ? checkprops : checked;
  return (
    <button
      id={id}
      onClick={() => {
        const nextValue = !safeCheck;
        if (onChange) onChange({ name, value: nextValue });
        setChecked(!safeCheck);
      }}
      className={cn(buttonVariant({ status: safeCheck ? "check" : "uncheck" }))}
    >
      <Check
        className={cn(iconVariant({ status: safeCheck ? "check" : "uncheck" }))}
      />
    </button>
  );
}
