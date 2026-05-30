import { useActiveSection } from "../hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "act-1", label: "Act I" },
  { id: "act-2", label: "Act II" },
  { id: "act-3", label: "Act III" },
] as const;

const SideNav = () => {
  const activeId = useActiveSection(NAV_ITEMS.map((n) => n.id));

  return (
    <nav className="side-nav" aria-label="Section navigation">
      {NAV_ITEMS.map(({ id, label }) => (
        <div key={id} className="side-nav-item">
          <a
            href={`#${id}`}
            className={`side-nav-dot${activeId === id ? " active" : ""}`}
            aria-label={label}
            aria-current={activeId === id ? "true" : undefined}
          />
          <span className="side-nav-label">{label}</span>
        </div>
      ))}
    </nav>
  );
};

export default SideNav;
