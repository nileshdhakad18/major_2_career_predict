"use client";

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import type { TraitState } from "@/lib/types";

export function TraitChart({ state }: { state: TraitState }) {
  const data = [
    { subject: "Analytical", A: state.analytical * 100, fullMark: 100 },
    { subject: "Creativity", A: state.creativity * 100, fullMark: 100 },
    { subject: "Social", A: state.social * 100, fullMark: 100 },
    { subject: "Risk", A: state.risk * 100, fullMark: 100 },
    { subject: "Discipline", A: state.discipline * 100, fullMark: 100 },
  ];

  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Traits"
            dataKey="A"
            stroke="#6366f1"
            strokeWidth={2}
            fill="#8b5cf6"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' }}
            formatter={(val: number) => [`${Math.round(val)}%`, 'Score']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
