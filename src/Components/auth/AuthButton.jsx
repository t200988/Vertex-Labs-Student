import { Button } from "@heroui/react";

const AuthButton = ({ children, onClick, type = "button", disabled }) => {
  return (
    <Button
      type={type}
      isDisabled={disabled}
      onClick={onClick}
      className="mt-6 h-12.5 w-full rounded-full bg-[#009E89] text-sm font-bold text-white"
    >
      {children}
    </Button>
  );
};

export default AuthButton;
