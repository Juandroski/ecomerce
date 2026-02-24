import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "destructive" | "outline";
  size?: "sm" | "md" | "lg";
}

/**
 * Button Component - Theme-aware
 * ==============================
 *
 * Este componente usa las variables CSS del tema activo.
 * Los colores y estilos cambiarán automáticamente según el tema.
 *
 * @example
 * <Button variant="primary">Click me</Button>
 * <Button variant="secondary" size="lg">Large button</Button>
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    accent: "bg-accent text-accent-foreground hover:bg-accent/90",
    destructive:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline:
      "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  };

  const sizeStyles = {
    sm: "h-9 px-3 text-sm rounded-md",
    md: "h-10 px-4 py-2 rounded-lg",
    lg: "h-11 px-8 text-lg rounded-lg",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// Export default para compatibilidad
export default Button;
