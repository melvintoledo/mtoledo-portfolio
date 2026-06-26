import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm font-medium text-brand">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-2 text-muted-foreground">
        That page doesn&apos;t exist. Let&apos;s get you back to the work.
      </p>
      <Link href="/" className={cn(buttonVariants(), "mt-6 h-10 gap-1.5")}>
        <ArrowLeft className="size-4" />
        Back home
      </Link>
    </div>
  );
}
