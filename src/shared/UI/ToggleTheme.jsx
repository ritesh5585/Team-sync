import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../state/themeSlice";

const ToggleTheme = () => {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);
  const isLight = mode === "light";

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggleTheme}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      title={`Switch to ${isLight ? "dark" : "light"} theme`}
    >
      {isLight ? (
        <Moon size={18} aria-hidden="true" />
      ) : (
        <Sun size={18} aria-hidden="true" />
      )}
    </button>
  );
};

export default ToggleTheme;
