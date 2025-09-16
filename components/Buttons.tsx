import { ReactNode } from "react";

export function StatusButton({ color, title, icon }: { color: string; title: string; icon?: ReactNode; }) {

    return (
        <button className={`flex items-center gap-1 px-2.5 py-2 rounded-full text-sm font-medium ${color}`}>
            {title} {icon}
        </button>
    )
}