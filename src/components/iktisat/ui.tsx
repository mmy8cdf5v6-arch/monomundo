import type { ModuleId } from "@/types/iktisat";

export const moduleColorVar: Record<ModuleId, string> = {
  mikro: "var(--ik-mikro)",
  makro: "var(--ik-makro)",
  tarih: "var(--ik-tarih)",
};

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="ik-safe-top pb-5">
      {eyebrow ? (
        <p
          className="text-[13px] font-semibold tracking-wide uppercase"
          style={{ color: "var(--ik-accent)" }}
        >
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-1 text-[30px] leading-[1.15] font-semibold tracking-[-0.02em]">
        {title}
      </h1>
      {description ? (
        <p
          className="mt-2 text-[15px] leading-6"
          style={{ color: "var(--ik-muted)" }}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function ProgressRing({
  ratio,
  size = 74,
  label,
  color = "var(--ik-accent)",
}: {
  ratio: number;
  size?: number;
  label?: string;
  color?: string;
}) {
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(ratio, 0), 1);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--ik-border)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[15px] font-semibold">
        {label ?? `%${Math.round(clamped * 100)}`}
      </span>
    </div>
  );
}

export function Pill({
  children,
  color = "var(--ik-muted)",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-medium"
      style={{ color, background: "var(--ik-surface-2)" }}
    >
      {children}
    </span>
  );
}
