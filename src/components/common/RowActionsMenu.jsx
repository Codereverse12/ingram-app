import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function RowActionsMenu({ onView, onEdit, onDelete }) {
    const [open, setOpen] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const btnRef = useRef(null);
    const menuRef = useRef(null);

    const openMenu = () => {
        const rect = btnRef.current.getBoundingClientRect();
        setCoords({
            top: rect.bottom + window.scrollY + 4,
            left: rect.right + window.scrollX - 160, // 160 = menu width, aligns right edge
        });
        setOpen(true);
    };

    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (e) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target) &&
                !btnRef.current.contains(e.target)
            ) {
                setOpen(false);
            }
        };
        const handleScroll = () => setOpen(false);

        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("scroll", handleScroll, true);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("scroll", handleScroll, true);
        };
    }, [open]);

    return (
        <>
            <button
                ref={btnRef}
                type="button"
                className="btn btn-ghost btn-xs btn-square"
                onClick={() => (open ? setOpen(false) : openMenu())}
            >
                ⋯
            </button>

            {open &&
                createPortal(
                    <ul
                        ref={menuRef}
                        className="menu bg-base-100 rounded-box border-base-300 fixed z-50 w-40 border p-2 shadow"
                        style={{ top: coords.top, left: coords.left }}
                    >
                        <li>
                            <button
                                onClick={() => {
                                    setOpen(false);
                                    onView?.();
                                }}
                            >
                                View
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    setOpen(false);
                                    onEdit?.();
                                }}
                            >
                                Edit
                            </button>
                        </li>
                        <li>
                            <button
                                className="text-error"
                                onClick={() => {
                                    setOpen(false);
                                    onDelete?.();
                                }}
                            >
                                Delete
                            </button>
                        </li>
                    </ul>,
                    document.body
                )}
        </>
    );
}
