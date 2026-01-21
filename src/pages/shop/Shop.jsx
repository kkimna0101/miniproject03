import { useState } from 'react';
import menuData from '../../assets/api/menuData';
import Header from '../../components/common/header/Header';
import Footer from '../../components/common/footer/Footer';
import MenuList from '../../components/shop/menuList';
import ShopList from '../../components/common/shopList/ShopList';
import './style.css';
const Shop = ({ itemList, likedIds, toggleLike }) => {
    const [menus, setMenus] = useState(menuData);
    const [currentCategory, setCurrentCategory] = useState('All');
    const [sortType, setSortType] = useState('default');

    const onCategoryChange = (categoryLabel) => {
        setCurrentCategory(categoryLabel);
        setSortType('default');
    };

    const handleSort = (type) => {
        setSortType(type);
    };

    let filteredList =
        currentCategory === 'All'
            ? [...itemList]
            : itemList.filter((item) => item.category === currentCategory);

    if (sortType === 'low-price') {
        filteredList.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-price') {
        filteredList.sort((a, b) => b.price - a.price);
    } else if (sortType === 'name') {
        filteredList.sort((a, b) => a.name.localeCompare(b.name));
    }

    const sortOptions = [
        { id: 'default', label: '인기순' },
        { id: 'name', label: '상품명순' },
        { id: 'low-price', label: '낮은 가격순' },
        { id: 'high-price', label: '높은 가격순' },
        { id: 'review', label: '리뷰 많은 순' },
        { id: 'new', label: '신상품순' },
    ];

    return (
        <div className="shop">
            <Header />
            <MenuList
                menus={menus}
                onCategoryChange={onCategoryChange}
                currentCategory={currentCategory}
            />

            <div className="shop-inner">
                <span>Shop</span>
                <div className="shop-title">
                    <h2>{currentCategory}</h2>
                    <ul className="shop-sort">
                        {sortOptions.map((option) => (
                            <li
                                key={option.id}
                                className={sortType === option.id ? 'on' : ''}
                                onClick={() => handleSort(option.id)}
                            >
                                {option.label}
                            </li>
                        ))}
                    </ul>
                </div>

                <ShopList itemList={filteredList} likedIds={likedIds} toggleLike={toggleLike} />
            </div>
            <Footer />
        </div>
    );
};
export default Shop;
