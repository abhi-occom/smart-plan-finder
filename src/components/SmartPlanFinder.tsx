import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, Monitor, Tv, BookOpen } from "lucide-react";
import { Cohort, cohortConfig, SubOption } from "@/data/plans";

interface SmartPlanFinderProps {
  activeCohort: Cohort | null;
  subOption: SubOption | null;
  onSelectCohort: (cohort: Cohort | null) => void;
  onSelectSubOption: (sub: SubOption | null) => void;
}

const cohortIcons: Record<Cohort, React.ReactNode> = {
  gaming: <Gamepad2 size={28} strokeWidth={1.8} />,
  wfh: <Monitor size={28} strokeWidth={1.8} />,
  streaming: <Tv size={28} strokeWidth={1.8} />,
  study: <BookOpen size={28} strokeWidth={1.8} />,
};

export default function SmartPlanFinder({
  activeCohort,
  subOption,
  onSelectCohort,
  onSelectSubOption,
}: SmartPlanFinderProps) {
  const cohorts = Object.entries(cohortConfig) as [Cohort, typeof cohortConfig[Cohort]][];

  const handleCohortClick = (cohort: Cohort) => {
    if (activeCohort === cohort) {
      onSelectCohort(null);
      onSelectSubOption(null);
    } else {
      onSelectCohort(cohort);
      onSelectSubOption(null);
    }
  };

  const handleSubClick = (sub: SubOption) => {
    onSelectSubOption(subOption === sub ? null : sub);
  };

  const activeConfig = activeCohort ? cohortConfig[activeCohort] : null;

  return (
    <div className="pp-smart-finder">
      <div className="pp-smart-heading">
        <span className="pp-smart-eyebrow">Smart Plan Finder</span>
        <h2>Find the best plan for your needs in seconds</h2>
        <p>Tell us how you use your internet and we'll surface the most relevant plans first.</p>
      </div>

      <div className="pp-cohort-grid">
        {cohorts.map(([key, config]) => (
          <motion.button
            key={key}
            className={`pp-cohort-card ${activeCohort === key ? "active" : ""}`}
            onClick={() => handleCohortClick(key)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="pp-cohort-icon">{cohortIcons[key]}</span>
            <span className="pp-cohort-label">{config.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeConfig && (
          <motion.div
            key={activeCohort}
            className="pp-cohort-detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <p className="pp-cohort-desc">{activeConfig.description}</p>

            <div className="pp-sub-question">
              <span className="pp-sub-label">{activeConfig.subQuestion}</span>
              <div className="pp-sub-options">
                {activeConfig.subOptions.map((opt) => (
                  <button
                    key={opt.value}
                    className={`pp-sub-btn ${subOption === opt.value ? "active" : ""}`}
                    onClick={() => handleSubClick(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
