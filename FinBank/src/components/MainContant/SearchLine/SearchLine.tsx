import SearchIcon from '../../../assets/icons/search.png'


const SearchLine = () => {
    return (
        <div>
            <div className="section_right-search">
                <img className="search_icon" src={SearchIcon} alt="Поиск" />
                <input className="input_search" type="search" placeholder="Поиск" aria-label="Поиск по сайту" />
            </div>
        </div>
    );
}

export default SearchLine;
