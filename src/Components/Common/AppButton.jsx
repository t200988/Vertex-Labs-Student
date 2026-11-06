import { Button } from "@heroui/react";

function AppButton({ children, className = "", ...props }) {
  return (
    <Button
      variant="ghost"
      className={`rounded-full px-6 py-3 text-heading font-bold ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}

export default AppButton;
