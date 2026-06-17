import React from "react";

const SearchBar = ({ search, onSearch }) => {
  console.log("SearchBar Rendered");

  return (
    <input
      type="text"
      placeholder="Search student..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "300px"
      }}
    />
  );
};

export default React.memo(SearchBar);