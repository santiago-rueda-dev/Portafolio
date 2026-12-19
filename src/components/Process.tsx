import { motion } from 'motion/react';
import { LocalizedContent } from '../data/content';

interface ProcessProps {
  process: LocalizedContent['process'];
}

export function Process({ process }: ProcessProps) {
  return (
    <section
      id="proceso"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#08090C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-[#38BDF8]">
            {process.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl [text-wrap:balance]">
            {process.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A2AAB8]">{process.subtitle}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101217] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold tabular-nums text-[#38BDF8]">
                    {step.number}
                  </span>
                  <span className="font-mono text-xs text-[#6B7487]">
                    {index < process.steps.length - 1 ? '→' : '✓'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#F3F5F8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A2AAB8]">
                  {step.description}
                </p>
              </div>

              <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs font-medium text-[#CBD2DF]">
                {step.aiAdvantage}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
