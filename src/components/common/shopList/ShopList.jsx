import ShopItem from '../shopItem/ShopItem';
import './style.css';

const ShopList = ({ itemList, likedIds, toggleLike }) => {
    return (
        <div className="list-inner">
            <ul className="itemlist">
                {itemList.map((item) => (
                    <ShopItem
                        key={item.id}
                        item={item}
                        likedIds={likedIds}
                        toggleLike={toggleLike}
                    />
                ))}
            </ul>
        </div>
    );
};

export default ShopList;
