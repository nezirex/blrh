interface FilterItem {
  label: string;
  value: string;
}

interface FiltersProps {
  active: string;
  onChange: (value: string) => void;
  filters: FilterItem[];
}

export function Filters({ active, onChange, filters }: FiltersProps) {
  return (
    <div className="filters-section">
      <div className="filters-inner">
        <span className="filter-label">Filter:</span>
        {filters.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${active === f.value ? ' active' : ''}`}
            onClick={() => onChange(f.value)}
            aria-pressed={active === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
