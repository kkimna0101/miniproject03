import LikesRow from './LikesRow';
import './style.css';

const LikesTable = ({ likedItems, toggleLike, checkedIds, setCheckedIds }) => {
    const handleAllCheck = (e) => {
        if (e.target.checked) {
            setCheckedIds(likedItems.map((item) => item.id));
        } else {
            setCheckedIds([]);
        }
    };
    const handleSingleCheck = (id) => {
        if (checkedIds.includes(id)) {
            setCheckedIds(checkedIds.filter((checkedId) => checkedId !== id));
        } else {
            setCheckedIds([...checkedIds, id]);
        }
    };

    return (
        <div className="likes-inner">
            <table className="likes-table">
                <thead>
                    <tr>
                        <th>
                            <input
                                type="checkbox"
                                onChange={handleAllCheck}
                                checked={
                                    likedItems.length > 0 && checkedIds.length === likedItems.length
                                }
                            />
                        </th>
                        <th>상품정보</th>
                        <th>판매가</th>
                        <th>선택</th>
                    </tr>
                </thead>
                <tbody>
                    {likedItems.map((item) => (
                        <LikesRow
                            key={item.id}
                            item={item}
                            toggleLike={toggleLike}
                            isChecked={checkedIds.includes(item.id)}
                            onCheckChange={() => handleSingleCheck(item.id)}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LikesTable;
