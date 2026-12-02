"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certs } from "@/data/content";

export default function Certificates({ hint }: { hint: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const tilt = ["md:-rotate-3", "md:scale-110", "md:rotate-3"];

  return (
    <>
      <div className="grid items-center gap-8 md:grid-cols-3 md:gap-6">
        {certs.map((c, i) => (
          <motion.button key={c.name} onClick={() => setOpen(i)} aria-label={`${c.name}. ${hint}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }}
            className={`group mx-auto w-full max-w-[280px] transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 ${tilt[i % 3]}`}>
            <div className="overflow-hidden rounded-lg border-[6px] border-navy-900 bg-white shadow-xl shadow-sky-400/30 dark:border-sky-200/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt={c.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </div>
            <p className="mt-3 text-center text-sm font-semibold">{c.name}</p>
            <p className="text-center text-xs text-muted opacity-0 transition group-hover:opacity-100">{hint}</p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-navy-900/85 p-4 backdrop-blur-sm" role="dialog" aria-modal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              src={certs[open].img} alt={certs[open].name} className="max-h-[90vh] max-w-full rounded-lg object-contain shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}