import { useState } from 'react';

const FILTERS = ['All', 'Books', 'Free', 'Mobile', 'Camera'];

// WorldCat shows which libraries near the visitor hold a book.
const libraryLink = (query) => `https://search.worldcat.org/search?q=${encodeURIComponent(query)}`;

export default function ResourceList({ items }) {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? items : items.filter((item) => item.tags.includes(filter));

  return (
    <>
      <div className="chips" role="group" aria-label="Filter resources">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="resource-list">
        {shown.map((item) => (
          <li key={item.title} className="resource">
            <div className="resource-text">
              <div className="resource-title">{item.title}</div>
              <div className="resource-meta">{item.meta}</div>
            </div>
            {item.libraryQuery ? (
              <a href={libraryLink(item.libraryQuery)} target="_blank" rel="noopener">
                Find it at a library near me
              </a>
            ) : (
              <a href={item.url} target="_blank" rel="noopener">{item.cta}</a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
