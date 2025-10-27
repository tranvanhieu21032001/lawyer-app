import { useState, useRef, useEffect } from "react";
import icMore from "../../assets/icons/common/more.svg"
import { ReactSVG } from "react-svg";

interface Action {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

interface ActionsMenuProps {
  actions: Action[];
}

export function ActionsMenu({ actions }: ActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => setOpen(!open);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleToggle}
        className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
      >
        <ReactSVG src={icMore}/>
      </button>

      {open && (
        <div className="absolute flex flex-col right-0 mt-2 w-40 bg-white rounded-lg border border-slate-200 shadow-lg z-[300]">
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => {
                action.onClick();
                handleClose();
              }}
              disabled={action.disabled}
              className={`w-full text-left px-4 py-2 text-sm ${
                action.disabled
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
