import { useState } from 'react';
import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import LikesHeader from '../../components/likes/likesHeader/LikesHeader';
import LikesTable from '../../components/likes/likesTable/LikesTable';
import './style.css';

const Likes = ({ itemList, likedIds, setLikedIds, toggleLike }) => {
    const likedItems = itemList.filter((item) => likedIds.includes(item.id));
    const [checkedIds, setCheckedIds] = useState([]);
    const onClearAll = () => {
        if (likedIds.length === 0) return;
        if (window.confirm('찜 목록을 모두 삭제하시겠습니까?')) {
            setLikedIds([]);
            setCheckedIds([]);
        }
    };
    const onRemoveSelected = () => {
        if (checkedIds.length === 0) return alert('삭제할 항목을 선택해주세요.');
        if (window.confirm('선택한 항목을 삭제하시겠습니까?')) {
            const newLikedIds = likedIds.filter((id) => !checkedIds.includes(id));
            setLikedIds(newLikedIds);
            setCheckedIds([]);
        }
    };
    return (
        <div id="likes">
            <Header />
            <div className="inner">
                <LikesHeader
                    totalCount={likedItems.length}
                    onClearAll={onClearAll}
                    onRemoveSelected={onRemoveSelected}
                />

                <LikesTable
                    likedItems={likedItems}
                    toggleLike={toggleLike}
                    checkedIds={checkedIds}
                    setCheckedIds={setCheckedIds}
                />
            </div>
            <Footer />
        </div>
    );
};

export default Likes;
