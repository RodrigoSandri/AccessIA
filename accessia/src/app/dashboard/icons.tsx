type IconeProps = { className?: string };

const base = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

export function IconPainel({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <rect x="3" y="3" width="7" height="9" rx="1.5" />
            <rect x="14" y="3" width="7" height="5" rx="1.5" />
            <rect x="14" y="12" width="7" height="9" rx="1.5" />
            <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
    );
}

export function IconModerar({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
            <path d="M9 12l2 2 4-4" />
        </svg>
    );
}

export function IconLugar({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16" />
            <path d="M14 10h5a1 1 0 0 1 1 1v10" />
            <path d="M8 8h2M8 12h2M8 16h2M3 21h18" />
        </svg>
    );
}

export function IconPremio({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <circle cx="12" cy="9" r="6" />
            <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
        </svg>
    );
}

export function IconCasa({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <path d="M3 11l9-8 9 8" />
            <path d="M5 10v10h14V10" />
        </svg>
    );
}

export function IconCoracao({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z" />
        </svg>
    );
}

export function IconRelogio({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </svg>
    );
}

export function IconSeta({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export function IconMais({ className }: IconeProps) {
    return (
        <svg {...base} className={className}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v8M8 12h8" />
        </svg>
    );
}
