import * as React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 rounded-lg font-medium cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md"
    
    const variants = {
      default: "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600 active:scale-95",
      destructive: "bg-red-600 text-white hover:bg-red-700 active:scale-95",
      outline: "border-2 border-blue-300 bg-white text-blue-700 hover:bg-blue-50 hover:border-blue-400",
      secondary: "bg-blue-100 text-blue-900 hover:bg-blue-200 active:scale-95",
      ghost: "text-blue-700 hover:bg-blue-100",
      link: "text-blue-600 underline hover:text-blue-800",
    }

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 px-3 text-sm",
      lg: "h-11 px-8",
      icon: "h-10 w-10",
    }

    return (
      <button
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
