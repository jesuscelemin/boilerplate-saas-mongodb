import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";


interface ReturnBtnProps {
  linkHref: string;
  linkText: string;
  className?: string;
}

const ReturnBtn = ({ linkHref, linkText, className }: ReturnBtnProps) => {
  return (
    <Button
      variant="link"
      size="sm"
      className={cn("text-foreground", className)}
      asChild
    >
      <Link
        href={linkHref}
        className="p-0! hover:text-primary ease-in-out duration-300 transition"
      >
        <ArrowLeft className="size-4" />
        {linkText}
      </Link>
    </Button>
  );
};
export default ReturnBtn;
