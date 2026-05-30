import { useInView } from "../../hooks/useInView";
import { useCountUp } from "../../hooks/useCountUp";

const StatCard = ({
  target,
  label,
  formatK,
  suffix,
  enabled,
}: {
  target: number;
  label: string;
  formatK?: boolean;
  suffix?: string;
  enabled: boolean;
}) => {
  const display = useCountUp({ target, suffix, formatK, enabled });

  return (
    <div className="stat-card">
      <div className="stat-value">{display}</div>
      <p className="label-sm text-dim">{label}</p>
    </div>
  );
};

const ActLearnSection = () => {
  const { ref: treeRef, inView: treeVisible } = useInView<HTMLDivElement>({
    threshold: 0.3,
  });
  const { ref: statsRef, inView: statsVisible } = useInView<HTMLDivElement>({
    threshold: 0.5,
  });

  return (
    <section className="snap-section act-learn" id="act-2">
      <div className="section-inner">
        <h2 className="headline-lg" style={{ marginBottom: "4rem", textAlign: "center" }}>
          进化的刻度
        </h2>

        <div ref={treeRef} className="skill-tree-box image-placeholder">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            <path
              className={`draw-line${treeVisible ? " visible" : ""}`}
              d="M50 100 L50 60 L20 30 M50 60 L80 30 M50 60 L50 20"
              fill="none"
              stroke="#c9a84c"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="label-sm text-dim skill-tree-label">
            Creative × Technical
          </p>
        </div>

        <div ref={statsRef} className="stats-grid">
          <StatCard
            target={20000}
            label="Frames Annotated"
            formatK
            enabled={statsVisible}
          />
          <StatCard
            target={50}
            label="Projects Directed"
            suffix="+"
            enabled={statsVisible}
          />
        </div>
      </div>
    </section>
  );
};

export default ActLearnSection;
