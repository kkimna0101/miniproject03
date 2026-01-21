import './style.css';

const MenuLi = ({ menu, onCategoryChange, currentCategory }) => {
    const { id, category, isClass, label } = menu;

    return (
        <li
            className={currentCategory === label ? 'on' : ''}
            onClick={() => onCategoryChange(label)}
        >
            {label}
        </li>
    );
};

export default MenuLi;
