import { Check, Cloud, Database, LockKeyhole, UserRound, X } from "lucide-react";

/** Illustrations for the case studies and backend projects. All labels are generic, not real data. */

export type Visual = "assignment" | "migration" | "tracking" | "booking" | "leads";

const packet = (d: string, delay: number, duration = 3.5) => (
  <path
    key={d + delay}
    d={d}
    pathLength={100}
    className="packet"
    stroke="var(--accent)"
    strokeWidth="4"
    strokeLinecap="round"
    fill="none"
    style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
  />
);

const box = { fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 };
const title = { fill: "var(--text)", fontSize: 15, fontWeight: 600 };
const note = { fill: "var(--muted)", fontSize: 13 };

function Assignment() {
  const leads = [34, 106, 178];
  const managers = [58, 154];
  const wires = [
    "M128 55 C180 55 170 127 208 127 C246 127 236 82 290 82",
    "M128 127 H208 C246 127 236 178 290 178",
    "M128 199 C180 199 170 127 208 127 C246 127 236 82 290 82",
  ];
  return (
    <>
      {wires.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="2" />
      ))}
      {wires.map((d, i) => packet(d, i * 1.1))}
      {leads.map((y, i) => (
        <g key={y}>
          <rect x="24" y={y} width="104" height="42" rx="9" {...box} />
          <circle cx="44" cy={y + 21} r="5" fill="var(--accent)" />
          <text x="60" y={y + 26} {...title}>Lead {i + 1}</text>
        </g>
      ))}
      <circle cx="208" cy="127" r="31" fill="var(--accent)" className="hub-ring" />
      <circle cx="208" cy="127" r="31" fill="var(--accent)" />
      <text x="208" y="132" textAnchor="middle" fill="var(--on-accent)" fontSize="15" fontWeight="700">Rules</text>
      {managers.map((y, i) => (
        <g key={y}>
          <rect x="290" y={y} width="132" height="48" rx="9" {...box} />
          <UserRound x={302} y={y + 13} width={22} height={22} color="var(--accent)" />
          <text x="334" y={y + 29} {...title}>Manager {i + 1}</text>
        </g>
      ))}
    </>
  );
}

function Migration() {
  const lanes = [98, 127, 156];
  return (
    <>
      {lanes.map((y) => (
        <path key={y} d={`M148 ${y} H292`} stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="2" />
      ))}
      {lanes.map((y, i) => packet(`M148 ${y} H292`, i * 0.7, 2.4))}
      <rect x="24" y="62" width="124" height="130" rx="14" {...box} />
      <Database x={62} y={82} width={48} height={48} color="var(--muted)" strokeWidth={1.4} />
      <text x="86" y="156" textAnchor="middle" {...title}>Supabase</text>
      <text x="86" y="176" textAnchor="middle" {...note}>PostgreSQL</text>
      <rect x="292" y="62" width="124" height="130" rx="14" {...box} stroke="var(--accent)" />
      <Cloud x={330} y={82} width={48} height={48} color="var(--accent)" strokeWidth={1.4} />
      <text x="354" y="156" textAnchor="middle" {...title}>AWS</text>
      <text x="354" y="176" textAnchor="middle" {...note}>PostgreSQL</text>
    </>
  );
}

function Tracking() {
  const steps = ["Picked up", "In transit", "Out for delivery", "Delivered"];
  return (
    <>
      <rect x="24" y="44" width="150" height="166" rx="12" {...box} />
      <text x="42" y="72" {...title}>Carrier data</text>
      {[92, 64, 104, 48, 80].map((w, i) => (
        <rect key={w} x="42" y={90 + i * 22} width={w} height="8" rx="4" fill="var(--line)" />
      ))}
      <path d="M174 127 H250" stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="2" />
      {packet("M174 127 H250", 0, 2)}
      <path d="M268 60 V194" stroke="var(--accent)" strokeWidth="2.5" />
      {steps.map((step, i) => {
        const y = 60 + i * 44.7;
        return (
          <g key={step}>
            <circle cx="268" cy={y} r="8" fill="var(--accent)" className="step" style={{ animationDelay: `${i}s` }} stroke="var(--accent)" strokeWidth="2.5" />
            <text x="290" y={y + 5} {...title}>{step}</text>
          </g>
        );
      })}
    </>
  );
}

function Booking() {
  const rows = [
    { y: 40, result: "Booked", Icon: Check, color: "var(--ok)" },
    { y: 162, result: "Sold out", Icon: X, color: "var(--muted)" },
  ];
  const wires = ["M140 66 C190 66 176 127 220 127 C264 127 250 66 300 66", "M140 188 C190 188 176 127 220 127 C264 127 250 188 300 188"];
  return (
    <>
      {wires.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="2" />
      ))}
      {wires.map((d, i) => packet(d, i * 0.5, 4))}
      {rows.map(({ y, result, Icon, color }, i) => (
        <g key={result}>
          <rect x="20" y={y} width="120" height="52" rx="10" {...box} />
          <UserRound x={34} y={y + 15} width={22} height={22} color="var(--accent)" />
          <text x="66" y={y + 31} {...title}>User {i + 1}</text>
          <rect x="300" y={y} width="120" height="52" rx="10" {...box} stroke={color} />
          <Icon x={312} y={y + 16} width={20} height={20} color={color} strokeWidth={2.5} />
          <text x="340" y={y + 31} {...title}>{result}</text>
        </g>
      ))}
      <circle cx="220" cy="127" r="34" fill="var(--accent)" className="hub-ring" />
      <circle cx="220" cy="127" r="34" fill="var(--accent)" />
      <LockKeyhole x={206} y={112} width={28} height={28} color="var(--on-accent)" />
      <text x="220" y="186" textAnchor="middle" {...note}>Row lock</text>
    </>
  );
}

function Leads() {
  const routes = [
    ["POST", "/api/leads", "201"],
    ["GET", "/api/leads", "200"],
    ["PUT", "/api/leads/:id", "200"],
    ["DELETE", "/api/leads/:id", "200"],
  ];
  return (
    <g fontFamily="ui-monospace, Menlo, Consolas, monospace" fontSize="15">
      {routes.map(([method, path, status], i) => {
        const y = 31 + i * 50;
        return (
          <g key={method}>
            <rect x="34" y={y} width="372" height="42" rx="9" {...box} className="route" style={{ animationDelay: `${i}s` }} />
            <text x="52" y={y + 26} fill="var(--accent)" fontWeight="700">{method}</text>
            <text x="126" y={y + 26} fill="var(--text)">{path}</text>
            <circle cx="350" cy={y + 21} r="4" fill="var(--ok)" />
            <text x="388" y={y + 26} textAnchor="end" fill="var(--muted)">{status}</text>
          </g>
        );
      })}
    </g>
  );
}

const visuals = {
  booking: { Art: Booking, label: "Illustration: two users request the same seat; a row lock lets one book it." },
  leads: { Art: Leads, label: "Illustration: the API’s create, read, update and delete endpoints." },
  assignment: { Art: Assignment, label: "Illustration: leads pass through assignment rules to relationship managers." },
  migration: { Art: Migration, label: "Illustration: a PostgreSQL database moving from Supabase to AWS." },
  tracking: { Art: Tracking, label: "Illustration: raw carrier data becoming a clear shipment timeline." },
};

export function CaseVisual({ name }: { name: Visual }) {
  const { Art, label } = visuals[name];
  return (
    <svg viewBox="0 0 440 254" role="img" aria-label={label} className="mx-auto w-full max-w-[32rem]">
      <Art />
    </svg>
  );
}
