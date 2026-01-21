const LikesRow = ({ item, toggleLike, isChecked, onCheckChange }) => {
    return (
        <tr>
            <td>
                <input type="checkbox" checked={isChecked} onChange={onCheckChange} />
            </td>

            <td>
                <div className="product-container">
                    <div className="product-img-box">
                        <img src={item.imgurl} alt={item.name} className="product-img" />
                    </div>

                    <div className="product-info-text">
                        <span className="product-name">{item.name}</span>
                        <span className="product-option">{item.option}</span>
                    </div>
                </div>
            </td>

            <td>
                <strong>{item.price?.toLocaleString() || '10,000'}</strong> 원
            </td>

            <td>
                <div className="action-buttons">
                    <button className="btn-cart">장바구니에 추가</button>
                    <button className="btn-delete" onClick={() => toggleLike(item.id)}>
                        삭제
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default LikesRow;
