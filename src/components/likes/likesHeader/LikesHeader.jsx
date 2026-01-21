import './style.css';

const LikesHeader = ({ totalCount, onClearAll, onRemoveSelected }) => {
    return (
        <div>
            <div className="likes-title">
                <h2>찜 목록</h2>
            </div>
            <div className="likes-inner">
                <div className="likes-header">
                    <span className="total-count">총 {totalCount}개</span>
                    <div className="header-buttons">
                        <button onClick={onRemoveSelected}>선택 항목 삭제</button>
                        <button onClick={onClearAll}>전체 삭제</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LikesHeader;
