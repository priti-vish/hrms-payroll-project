import './SearchBar.css'

export function SearchBar({ placeholder, searchValue, setSearchValue }) {


    return (
        <>
            <div className="search-bar">
                <img src="search-icon.svg" alt="" height="20px" width="20px" />
                <input type="text"
                    value={searchValue} 
                    onChange={(e) => { setSearchValue(e.target.value) }}
                    placeholder={placeholder}
                    className="search-input" />

            </div>

        </>
    );
}