import { cn } from "@/lib/utils";

type BrandProps = {
    className?: string;
    markOnly?: boolean;
};

export const BrandMark = ({ className }: { className?: string }) => (
    <svg
        aria-hidden="true"
        className={cn("shrink-0", className)}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="24" cy="24" r="22" fill="#7C6CF2" />
        <g fill="white">
            <rect x="20.75" y="10.5" width="6.5" height="27" rx="1.5" />
            <rect x="10.5" y="20.75" width="27" height="6.5" rx="1.5" />
            <rect x="20.75" y="10.5" width="6.5" height="27" rx="1.5" transform="rotate(45 24 24)" />
            <rect x="20.75" y="10.5" width="6.5" height="27" rx="1.5" transform="rotate(-45 24 24)" />
        </g>
    </svg>
);

export const Brand = ({ className, markOnly = false }: BrandProps) => (
    <span className={cn("inline-flex items-center gap-2.5", className)} aria-label="Veyra">
        <BrandMark className="h-8 w-8" />
        {!markOnly && (
            <span className="text-xl font-semibold tracking-[-0.04em] text-white">
                veyra<span className="text-primary">.</span>
            </span>
        )}
    </span>
);
