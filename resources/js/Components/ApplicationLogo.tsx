export default function ApplicationLogo({ className = '' }: { className?: string }) {
    return (
        <span className={`font-mono text-sm uppercase tracking-[0.35em] text-brand ${className}`}>
            ZY
        </span>
    );
}
