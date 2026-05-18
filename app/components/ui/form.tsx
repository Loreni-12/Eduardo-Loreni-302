import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"

export interface FormFieldContextValue {
  name: string
  id: string
}

const FormFieldContext = React.createContext<FormFieldContextValue | undefined>(undefined)

export const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }
  return fieldContext
}

interface FormFieldProps extends React.PropsWithChildren {
  name: string
}

export const FormField = ({ name, children }: FormFieldProps) => (
  <FormFieldContext.Provider value={{ name, id: `form-${name}` }}>
    <div className="space-y-2">{children}</div>
  </FormFieldContext.Provider>
)

export const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
    {...props}
  />
))
FormLabel.displayName = "FormLabel"

export const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={`text-sm font-medium text-destructive ${className}`}
    {...props}
  />
))
FormMessage.displayName = "FormMessage"
