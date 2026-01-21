import { IoIosSearch } from 'react-icons/io';
import './style.css';
import { useState } from 'react';

const SearchFilter = ({ onSearch }) => {
    const [text, setText] = useState('');
    const handleClick = () => {
        onSearch(text);
    };

    const handleTagClick = (tag) => {
        setText(tag);
        onSearch(tag);
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleClick();
    };

    return (
        <div className="search-filter-wrapper">
            <div className="search-main-area">
                <div className="search-input-container">
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button className="main-search-btn" onClick={handleClick}>
                        <IoIosSearch size={32} />
                    </button>
                </div>
                <div className="recommend-hashes">
                    <span onClick={() => handleTagClick('립펜슬')}>
                        #오버립치트키 BEST ITEM 립펜슬
                    </span>
                    <span onClick={() => handleTagClick('틴트')}>
                        #물빛광틴트 비건 인증! 착한 틴트
                    </span>
                    <span onClick={() => handleTagClick('립스틱')}>
                        #초강력멜팅립스틱 탱글+투명 립스틱
                    </span>
                </div>
            </div>

            <div className="filter-grid-table">
                <div className="grid-row">
                    <div className="grid-label">상품분류</div>
                    <div className="grid-content">
                        <div className="category-list">
                            <span className="active">All</span>
                            <span>Eye</span>
                            <span>Lip</span>
                            <span>Face</span>
                            <span>Cleansing</span>
                            <span>Tool</span>
                        </div>
                    </div>
                </div>

                <div className="grid-row">
                    <div className="grid-label">가격</div>
                    <div className="grid-content">
                        <div className="price-input-wrapper">
                            <input type="text" placeholder="0" />
                            <span className="tilde">~</span>
                            <input type="text" placeholder="10,000" />
                            <button className="grid-search-icon-btn">
                                <IoIosSearch size={22} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid-row">
                    <div className="grid-label">혜택</div>
                    <div className="grid-content benefit-tags">
                        <span>쿠폰상품</span>
                        <span>세일상품</span>
                        <span className="disabled">1+1</span>
                        <span>증정상품</span>
                        <span className="disabled">무료배송</span>
                    </div>
                </div>

                <div className="grid-row">
                    <div className="grid-label">결과 내 재검색</div>
                    <div className="grid-content">
                        <div className="inner-search-box">
                            <input type="text" placeholder="결과 내 재검색" />
                            <button className="grid-search-icon-btn">
                                <IoIosSearch size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchFilter;
