function SearchBar({
    searchTerm,
    setSearchTerm,
    searchMovies,
}) {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search Movies..."
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        searchMovies();
                    }
                }}
            />

            <button onClick={searchMovies}>
                Search
            </button>
        </div>
    );
}

export default SearchBar;