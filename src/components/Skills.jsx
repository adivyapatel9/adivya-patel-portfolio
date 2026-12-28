import { useState } from 'react';
import { FileText, Film, Layers, Sparkles, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const ICON_MAP = {
  Sparkles,
  Layers,
  FileText,
  Film,
  Terminal,
};

export function Skills({ onFilterChange }) {
  const [selectedId, setSelectedId] = useState('all');

  const handleSelect = (id) => {
    setSelectedId(id);
    if (onFilterChange) onFilterChange(id);
  };

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">03 — Skills &amp; Expertise</p>
          <h2 className="section-title">Practical tools and areas of active learning.</h2>
          <p className="section-subtitle">
            An honest overview of the AI workflows, creative tools, and foundational technologies I work with and am actively learning — without arbitrary percentage ratings.
          </p>
        </div>

        <div className="skills-filter reveal" role="tablist" aria-label="Filter skill categories">
          <button
            type="button"
            id="skills-filter-all"
            role="tab"
            aria-selected={selectedId === 'all'}
            className={`filter-tab${selectedId === 'all' ? ' is-active' : ''}`}
            onClick={() => handleSelect('all')}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              id={`skills-filter-${category.id}`}
              role="tab"
              aria-selected={selectedId === category.id}
              className={`filter-tab${selectedId === category.id ? ' is-active' : ''}`}
              onClick={() => handleSelect(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Sparkles;
            return (
              <article
                key={category.id}
                className={`surface-card skill-card${
                  category.wide && selectedId === 'all' ? ' skill-card--wide' : ''
                } reveal is-visible`}
                style={{ '--reveal-delay': `${idx * 60}ms` }}
              >
                <div className="skill-card__head">
                  <div className="skill-card__title-group">
                    <div className="skill-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="skill-card__code">{category.code}</p>
                      <h3 className="skill-card__title">{category.title}</h3>
                    </div>
                  </div>
                  <span className={`tag tag--${category.levelTone}`}>
                    {category.level}
                  </span>
                </div>

                {category.items ? (
                  <div className="level-grid">
                    {category.items.map((item) => (
                      <div key={item.name} className="level-row">
                        <span className="level-row__name">{item.name}</span>
                        <span className={`tag tag--${item.tone}`}>{item.level}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    {category.tools && category.tools.length > 0 && (
                      <div>
                        <p className="skill-card__group-label">{category.toolsLabel}</p>
                        <div className="skill-chips">
                          {category.tools.map((tool) => (
                            <span key={tool} className="skill-chip">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="skill-card__group-label">{category.capabilitiesLabel}</p>
                      <ul className="skill-capabilities">
                        {category.capabilities.map((cap) => (
                          <li key={cap}>{cap}</li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
