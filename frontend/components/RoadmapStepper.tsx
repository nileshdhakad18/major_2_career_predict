import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function RoadmapStepper({ steps }: { steps: string[] }) {
  if (!steps?.length) return <p className="text-sm text-slate-500">No roadmap steps.</p>;

  return (
    <div className="relative border-l-2 border-indigo-100 ml-4 space-y-8 pb-4 mt-6">
      {steps.map((step, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15 }}
          className="relative pl-8"
        >
          <div className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-indigo-500 shadow-sm">
            <Check className="h-4 w-4 text-white" strokeWidth={3} />
          </div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-1">Step {i + 1}</h4>
          <p className="text-sm font-medium leading-relaxed text-slate-700">{step}</p>
        </motion.div>
      ))}
    </div>
  );
}
