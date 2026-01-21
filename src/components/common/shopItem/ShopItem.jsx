import { IoMdCart, IoMdHeart, IoMdHeartEmpty } from 'react-icons/io';
import './style.css';

const ShopItem = ({ item, likedIds, toggleLike }) => {
    const isLiked = likedIds.includes(item.id);

    const { id, name, price, originalPrice, discountRate, category, imgurl } = item;

    return (
        <li className="shop-item">
            <p className="pic">
                <img src={imgurl} alt={name} />
            </p>
            <div className="text">
                <div className="item-title">
                    <span>{name}</span>
                    <div className="icon">
                        <i onClick={() => toggleLike(id)} style={{ cursor: 'pointer' }}>
                            {isLiked ? <IoMdHeart style={{ color: 'red' }} /> : <IoMdHeartEmpty />}
                        </i>
                        <i>
                            <IoMdCart />
                        </i>
                    </div>
                </div>
                <p>
                    {discountRate && <span className="discount">{discountRate} </span>}
                    {price.toLocaleString()} 원
                </p>
            </div>
        </li>
    );
};

export default ShopItem;
