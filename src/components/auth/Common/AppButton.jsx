import { Button } from "@heroui/react";

function AppButton({ children, className = "", ...props }) {
  return (
    <Button className={` rounded-full px-6 py-3 ${className}`} {...props}>
      {children}
    </Button>
  );
}

export default AppButton;
