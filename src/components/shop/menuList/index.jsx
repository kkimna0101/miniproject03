import MenuLi from './MenuLi';
import './style.css';

const MenuList = ({ menus, onCategoryChange, currentCategory }) => {
    return (
        <ul className="menu">
            {menus.map((menu) => (
                <MenuLi
                    key={menu.id}
                    menu={menu}
                    onCategoryChange={onCategoryChange}
                    currentCategory={currentCategory}
                />
            ))}
        </ul>
    );
};

export default MenuList;
