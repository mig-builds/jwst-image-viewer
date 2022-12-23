import React, { useState } from 'react';

const SUGGESTED_QUERIES = [
  'James Webb Space Telescope',
  'Carina Nebula',
  "Stephan's Quintet",
  'Southern Ring Nebula',
  'WASP-96 b',
  'Deep Field'
];

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('James Webb Space Telescope');

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query);
  }

  function handleSuggestionClick(suggestion) {
    setQuery(suggestion);
    onSearch(suggestion);
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search NASA image archive..."
        />
        <button type="submit">Search</button>
      </form>
      <div className="suggestions-row">
        {SUGGESTED_QUERIES.map((suggestion) => (
          <button key={suggestion} className="suggestion-chip" onClick={() => handleSuggestionClick(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;

// small fix

// review
