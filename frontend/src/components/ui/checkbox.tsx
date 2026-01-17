import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "../../lib/utils"

const Checkbox = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement> & { checked?: boolean; onCheckedChange?: (checked: boolean) => void }
>(({ className, checked: controlledChecked, onCheckedChange, ...props }, ref) => {
    const [internalChecked, setInternalChecked] = React.useState(false);
    const checked = controlledChecked !== undefined ? controlledChecked : internalChecked;

    const handleClick = () => {
        const newChecked = !checked;
        if (controlledChecked === undefined) {
            setInternalChecked(newChecked);
        }
        onCheckedChange?.(newChecked);
    };

    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={handleClick}
            ref={ref}
            className={cn(
                "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                checked && "bg-primary text-primary-foreground border-primary",
                className
            )}
            {...props}
        >
            {checked && <Check className="h-3 w-3 text-white" />}
        </button>
    );
})
Checkbox.displayName = "Checkbox"

export { Checkbox }
