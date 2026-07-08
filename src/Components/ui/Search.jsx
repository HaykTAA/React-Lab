import React from 'react';
import axios from "axios";

const Search = () => {
    const [searchText, setSearchText] = React.useState('');

    const handleSearch = async () => {

    }
    return (
        <div>
            <input
                onClick={() => handleSearch()}
                value={searchText}
                type="text"
            />
        </div>
    );
};

export default Search;