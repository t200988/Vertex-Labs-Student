import { Heart } from "lucide-react";

const HeartButton = ({ isLiked = false, onClick, disabled = false }) => {
  return (
    <Heart
      className="absolute top-2 right-1.75 cursor-pointer"
      size={30}
      color={isLiked ? "red" : "gray"}
      fill={isLiked ? "red" : "none"}
      onClick={disabled ? undefined : onClick}
    />
  );
};

export default HeartButton;
