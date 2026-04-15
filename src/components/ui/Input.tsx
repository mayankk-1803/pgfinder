import * as React from "react"
import { cn } from "../../lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, id, ...props }, ref) => {
    const inputId = id || React.useId()
    
    return (
      <div className="relative group w-full">
        <input
          id={inputId}
          type={type}
          className={cn(
            "peer w-full h-14 px-4 pt-4 pb-1 rounded-2xl border-2 bg-transparent text-slate-900 outline-none transition-all placeholder:text-transparent",
            error 
              ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500" 
              : "border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 hover:border-slate-300",
            className
          )}
          placeholder={label}
          ref={ref}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-4 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform cursor-text text-slate-500 duration-200",
            "peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100",
            "peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-blue-500",
            error && "text-red-500 peer-focus:text-red-500"
          )}
        >
          {label}
        </label>
        {error && (
          <p className="mt-1 ml-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"
