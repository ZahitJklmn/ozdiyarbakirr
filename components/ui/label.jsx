import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")

const Label = ({ className, ...props }) => <label className={cn(labelVariants(), className)} {...props} />

export { Label }
