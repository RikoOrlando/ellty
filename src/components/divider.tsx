import { cn } from "@/utils/helpers";

interface DividerProps {
  className?: string;
}

export const Divider = ({ className }: DividerProps) => {
  return (
    <div
      className={cn(
        "border-0 border-b border-solid border-gray-main w-full",
        className
      )}
    />
  );
};
