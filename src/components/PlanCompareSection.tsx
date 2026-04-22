import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import {
  Plan,
  plans as allPlans,
  Cohort,
  SubOption,
  cohortConfig,
  rankPlans,
  getRecommendedIds,
  getDisplayPrice,
} from "@/data/plans";
import SmartPlanFinder from "./SmartPlanFinder";

const SPEED_FILTERS = [0, 25, 50, 100, 250, 500, 750, 1000];
const STATES = ["NSW", "VIC", "QLD", "SA", "WA", "TAS", "ACT", "NT"];

function starsStyle(rating: number): string {
  return `${(rating / 5) * 100}%`;
}

export default function PlanCompareSection() {
  const [activeCohort, setActiveCohort] = useState<Cohort | null>(null);
  const [subOption, setSubOption] = useState<SubOption | null>(null);
  const [stateFilter, setStateFilter] = useState("");
  const [postcode, setPostcode] = useState("");
  const [suburb, setSuburb] = useState("");
  const [speedFilter, setSpeedFilter] = useState(0);
  const [sortBy, setSortBy] = useState<"price" | "speed" | "rating">("price");
  const [statusMsg, setStatusMsg] = useState("");
  const [compareIds, setCompareIds] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);

  const tableRef = useRef<HTMLDivElement>(null);

  const filteredPlans = useMemo(() => {
    return allPlans.filter((p) => {
      if (stateFilter && !p.states.includes(stateFilter)) return false;
      if (speedFilter && p.speed !== speedFilter) return false;
      return true;
    });
  }, [stateFilter, speedFilter]);

  const sortedPlans = useMemo(() => {
    let list = [...filteredPlans];
    if (activeCohort) {
      list = rankPlans(list, activeCohort, subOption ?? undefined);
    } else {
      list.sort((a, b) => {
        if (sortBy === "price") return getDisplayPrice(a) - getDisplayPrice(b);
        if (sortBy === "speed") return b.speed - a.speed;
        return b.rating - a.rating;
      });
    }
    return list;
  }, [filteredPlans, activeCohort, subOption, sortBy]);

  const recommendedIds = useMemo(() => {
    if (!activeCohort) return new Set<string>();
    return getRecommendedIds(filteredPlans, activeCohort, subOption ?? undefined);
  }, [filteredPlans, activeCohort, subOption]);

  const handleCheck = () => {
    if (!stateFilter) {
      setStatusMsg("Please select a state first.");
      return;
    }
    const parts: string[] = [stateFilter];
    if (postcode) parts.push(postcode);
    if (suburb) parts.push(suburb);
    setStatusMsg(`Showing plans available in ${parts.join(", ")}.`);
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < 4) next.add(id);
      return next;
    });
  };

  const comparePlans = allPlans.filter((p) => compareIds.has(p.id));

  const handleCohortSelect = (cohort: Cohort | null) => {
    setActiveCohort(cohort);
    if (cohort && tableRef.current) {
      setTimeout(() => {
        tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 350);
    }
  };

  const handleReset = () => {
    setActiveCohort(null);
    setSubOption(null);
  };

  // Get badge text for recommended plans (top plan gets primary badge, others get secondary)
  const getBadgeText = (planId: string): string | null => {
    if (!activeCohort || !recommendedIds.has(planId)) return null;
    const config = cohortConfig[activeCohort];
    const recArray = Array.from(recommendedIds);
    const idx = recArray.indexOf(planId);
    if (idx === 0) return config.badgeLabel;
    if (idx < config.secondaryBadges.length + 1) return config.secondaryBadges[idx - 1];
    return config.badgeLabel;
  };

  return (
    <section id="planpal-compare-section">
      <div className="pp-wrap">
        <SmartPlanFinder
          activeCohort={activeCohort}
          subOption={subOption}
          onSelectCohort={handleCohortSelect}
          onSelectSubOption={setSubOption}
        />

        <AnimatePresence>
          {activeCohort && (
            <motion.div
              className="pp-rec-header"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <span className="pp-rec-label">
                ✦ Recommended plans for {cohortConfig[activeCohort].label}
              </span>
              <button className="pp-rec-reset" onClick={handleReset}>
                <RotateCcw size={14} />
                Reset recommendations
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pp-heading">
          <h2>Compare plans in your area</h2>
          <p>Filter by speed needs. We show options clearly and neutrally.</p>
        </div>

        <div className="pp-filter-card">
          <div className="pp-filter-grid">
            <div className="pp-field">
              <label>State</label>
              <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                <option value="">Select state</option>
                {STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="pp-field">
              <label>Postcode</label>
              <input
                type="text"
                placeholder="e.g. 2000"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
              />
            </div>
            <div className="pp-field">
              <label>Suburb</label>
              <input
                type="text"
                placeholder="e.g. Sydney"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value)}
              />
            </div>
            <button className="pp-check-btn" onClick={handleCheck}>
              📍 Check Availability
            </button>
          </div>
          <p className="pp-helper">Availability varies by address. Confirm during signup.</p>
          {statusMsg && <p className="pp-status show">{statusMsg}</p>}
        </div>

        <div className="pp-toolbar">
          <div className="pp-chips">
            {SPEED_FILTERS.map((s) => (
              <button
                key={s}
                className={`pp-chip ${speedFilter === s ? "active" : ""}`}
                onClick={() => setSpeedFilter(s)}
              >
                {s === 0 ? "All" : `${s} Mbps`}
              </button>
            ))}
          </div>
          <div className="pp-sort">
            <span>Sort:</span>
            {(["price", "speed", "rating"] as const).map((key) => (
              <button
                key={key}
                className={`pp-sort-btn ${!activeCohort && sortBy === key ? "active" : ""}`}
                onClick={() => { setSortBy(key); setActiveCohort(null); setSubOption(null); }}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="pp-table-wrap" ref={tableRef}>
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Plan</th>
                <th>Speed</th>
                <th>Price</th>
                <th>Google Rating</th>
                <th>Compare</th>
              </tr>
            </thead>
            <tbody>
              {sortedPlans.length === 0 && (
                <tr>
                  <td colSpan={6} className="pp-empty-cell">
                    No plans match your current filters.
                  </td>
                </tr>
              )}
              {sortedPlans.map((plan) => {
                const isRec = recommendedIds.has(plan.id);
                const badge = getBadgeText(plan.id);
                const displayPrice = getDisplayPrice(plan);
                return (
                  <tr
                    key={plan.id}
                    className={`${isRec ? "pp-row-recommended" : ""} ${plan.isOccom ? "pp-row-occom" : ""}`}
                  >
                    <td>
                      <div className="pp-plan">
                        <strong>{plan.provider}</strong>
                        {plan.technology && (
                          <span className="pp-badge">{plan.technology}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="pp-plan-cell">
                        {plan.planName}
                        {badge && (
                          <span className="pp-rec-badge">{badge}</span>
                        )}
                      </div>
                    </td>
                    <td>{plan.speed} Mbps</td>
                    <td className="pp-price">
                      {plan.promoPrice ? (
                        <span className="pp-price-wrap">
                          <span className="pp-price-promo">${plan.promoPrice}/mo</span>
                          <span className="pp-price-original">${plan.price}/mo</span>
                        </span>
                      ) : (
                        `$${plan.price}/mo`
                      )}
                    </td>
                    <td>
                      <div className="pp-rating">
                        <span
                          className="pp-stars"
                          style={{ "--fill": starsStyle(plan.rating) } as React.CSSProperties}
                        >
                          ★★★★★
                        </span>
                        <span>{plan.rating}</span>
                      </div>
                    </td>
                    <td>
                      <input
                        type="checkbox"
                        className="pp-compare-box"
                        checked={compareIds.has(plan.id)}
                        onChange={() => toggleCompare(plan.id)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={`pp-compare-bar ${compareIds.size > 0 ? "show" : ""}`}>
          <div>
            <strong>Selected for comparison</strong>
            <div className="pp-compare-list">
              {comparePlans.map((p) => (
                <span key={p.id} className="pp-mini-pill">
                  {p.provider} — {p.planName}
                </span>
              ))}
            </div>
          </div>
          <div className="pp-compare-actions">
            <button
              className="pp-btn pp-btn-secondary"
              onClick={() => setCompareIds(new Set())}
            >
              Clear
            </button>
            <button
              className="pp-btn pp-btn-primary"
              onClick={() => setModalOpen(true)}
            >
              Compare now
            </button>
          </div>
        </div>
      </div>

      <div
        className={`pp-modal-backdrop ${modalOpen ? "show" : ""}`}
        onClick={() => setModalOpen(false)}
      >
        <div className="pp-modal" onClick={(e) => e.stopPropagation()}>
          <div className="pp-modal-head">
            <h3>Plan comparison</h3>
            <button className="pp-close" onClick={() => setModalOpen(false)}>
              ×
            </button>
          </div>
          {comparePlans.length > 0 && (
            <table className="pp-compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  {comparePlans.map((p) => (
                    <th key={p.id}>{p.provider}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Plan</strong></td>
                  {comparePlans.map((p) => <td key={p.id}>{p.planName}</td>)}
                </tr>
                <tr>
                  <td><strong>Speed</strong></td>
                  {comparePlans.map((p) => <td key={p.id}>{p.speed} Mbps</td>)}
                </tr>
                <tr>
                  <td><strong>Price</strong></td>
                  {comparePlans.map((p) => (
                    <td key={p.id}>
                      {p.promoPrice
                        ? <><strong>${p.promoPrice}/mo</strong> <span style={{ textDecoration: "line-through", opacity: 0.5 }}>${p.price}/mo</span></>
                        : `$${p.price}/mo`
                      }
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Technology</strong></td>
                  {comparePlans.map((p) => <td key={p.id}>{p.technology}</td>)}
                </tr>
                <tr>
                  <td><strong>Rating</strong></td>
                  {comparePlans.map((p) => <td key={p.id}>{p.rating} ★ ({p.ratingCount.toLocaleString()})</td>)}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
