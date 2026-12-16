import { useId } from "react";
import { brand } from "@/data/landingData";

export default function BrandLogo({ variant = "light" }) {
  const gradientId = useId();
  const isLightText = variant === "light";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-7 w-7 shrink-0"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="2"
            y1="2"
            x2="26"
            y2="26"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="7"
          fill={isLightText ? "#0F172A" : "#F8FAFC"}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.5"
        />
        <path
          d="M9.5 8V20M9.5 14L17.5 8.5M12.5 12L18.5 19.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.5" cy="8.5" r="1.5" fill="#10B981" />
      </svg>
      <span
        className={`text-base font-semibold tracking-tight ${
          isLightText ? "text-white" : "text-slate-900"
        }`}
      >
        {brand.name}
      </span>
    </span>
  );
}
