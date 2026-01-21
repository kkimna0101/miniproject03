import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './pages/shop/Shop';
import Search from './pages/search/Search';
import Likes from './pages/likes/Likes';
import itemList from './assets/api/itemData';

const App = () => {
    const [likedIds, setLikedIds] = useState([]);

    const toggleLike = (id) => {
        if (likedIds.includes(id)) {
            setLikedIds(likedIds.filter((itemId) => itemId !== id));
        } else {
            setLikedIds([...likedIds, id]);
        }
    };

    return (
        <BrowserRouter>
            <div id="wrap">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Shop itemList={itemList} likedIds={likedIds} toggleLike={toggleLike} />
                        }
                    />
                    <Route
                        path="/search"
                        element={
                            <Search
                                itemList={itemList}
                                likedIds={likedIds}
                                toggleLike={toggleLike}
                            />
                        }
                    />
                    <Route
                        path="/likes"
                        element={
                            <Likes
                                itemList={itemList}
                                likedIds={likedIds}
                                toggleLike={toggleLike}
                                setLikedIds={setLikedIds}
                            />
                        }
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;
