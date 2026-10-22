import { Button } from "@heroui/react";

const AuthButton = ({ children, onClick }) => {
  return (
    <Button
      onClick={onClick}
      className="mt-6 h-[50px] w-full rounded-full bg-[#009E89] text-sm font-bold text-white"
    >
      {children}
    </Button>
  );
};

export default AuthButton;
