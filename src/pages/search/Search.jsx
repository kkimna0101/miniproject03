import './style.css';
import SearchFilter from '../../components/search/searchFilter/SearchFilter';
import Header from '../../components/common/header/Header';
import Footer from '../../components/common/footer/Footer';
import ShopList from '../../components/common/shopList/ShopList';
import productList from '../../assets/api/itemData';
import { useState } from 'react';

const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredItems, setFilteredItems] = useState([]);

    const handleSearch = (term) => {
        setSearchTerm(term);
        if (term.trim() === '') {
            setFilteredItems([]);
        } else {
            const results = productList.filter((item) =>
                item.name.toLowerCase().includes(term.toLowerCase())
            );
            setFilteredItems(results);
        }
    };

    const onSort = (type) => {
        let sortedData = [...filteredItems]; 

        switch (type) {
            case 'low-price':
                sortedData.sort((a, b) => a.price - b.price);
                break;
            case 'high-price':
                sortedData.sort((a, b) => b.price - a.price);
                break;
            case 'name': 
                sortedData.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }
        setFilteredItems(sortedData); 
    };
    return (
        <>
            <Header />
            <div className="search-page">
                <div className="search-title">
                    <h2>상품 검색</h2>
                    
                </div>

                <div className="search-inner">
                    <SearchFilter onSearch={handleSearch} />

                    <div className="list-meta">
                        <div className="total">총 {filteredItems.length}개</div>
                        <div className="sort-box">
                            <span onClick={() => onSort('name')}>상품명순</span>
                            <span onClick={() => onSort('low-price')}>낮은 가격순</span>
                            <span onClick={() => onSort('high-price')}>높은 가격순</span>
                        </div>
                    </div>

                    <div className="list-container">
                        {filteredItems.length > 0 ? (
                            <ShopList
                                itemList={filteredItems}
                                likedIds={[]}
                                toggleLike={() => {}}
                            />
                        ) : (
                            <div className="placeholder">
                                {searchTerm === ''
                                    ? '검색어를 입력해 주세요.'
                                    : `"${searchTerm}"에 대한 검색 결과가 없습니다.`}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Search;
