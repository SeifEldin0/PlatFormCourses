import React from 'react'

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <input
      type="text"
      placeholder="Search courses by title..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      style={{
        padding: '10px',
        width: '100%',
        marginBottom: '20px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        backgroundColor: 'rgba(105, 110, 47, 0.64)',
        color: '#333',
        fontSize: '16px',
        outline: 'none',
        transition: 'border-color 0.3s ease',
        
      }}
    />
  )
}

export default SearchBar
