import { passwordScore } from "../validate";

// Full class names picked from objects (never built with ${ })
const barColor: Record<number, string> = {
  0: "bg-red-500",
  1: "bg-red-500",
  2: "bg-yellow-400",
  3: "bg-green-500",
};

const barWidth: Record<number, string> = {
  0: "w-1/12",
  1: "w-1/3",
  2: "w-2/3",
  3: "w-full",
};

const labelText: Record<number, string> = {
  0: "Weak",
  1: "Weak",
  2: "Medium",
  3: "Strong",
};

const labelColor: Record<number, string> = {
  0: "text-red-600",
  1: "text-red-600",
  2: "text-yellow-600",
  3: "text-green-600",
};

// Password strength bar
export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const score = passwordScore(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div className={["h-2 rounded-full transition-all", barColor[score], barWidth[score]].join(" ")} />
      </div>
      <p className={["mt-1 text-xs font-semibold", labelColor[score]].join(" ")}>{labelText[score]}</p>
    </div>
  );
}
