import React from 'react'

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="search-container" style={{ position: 'relative', width: '100%' }}>
      <input
        type="text"
        placeholder="Search courses..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="glass"
        style={{
          padding: '0.875rem 1.5rem',
          width: '100%',
          borderRadius: '1.25rem',
          color: 'var(--text-primary)',
          fontSize: '1rem',
          outline: 'none',
          border: '1px solid var(--glass-border)',
          transition: 'all 0.3s ease',
          background: 'rgba(255, 255, 255, 0.05)'
        }}
        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
        onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
      />
    </div>
  )
}

export default SearchBar
