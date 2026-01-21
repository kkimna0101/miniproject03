import { IoIosSearch, IoMdCart, IoMdHeart, IoMdHeartEmpty, IoMdPerson } from 'react-icons/io';
import { Link } from 'react-router-dom';

const Icons = () => {
    return (
        <div className="icon">
            <Link to="/search">
                <i>
                    <IoIosSearch />
                </i>
            </Link>
            <i>
                <IoMdPerson />
            </i>
            <Link to="/likes">
                <i>
                    <IoMdHeart />
                    {/* <IoMdHeart /> */}
                </i>
            </Link>
            <i>
                <IoMdCart />
            </i>
        </div>
    );
};

export default Icons;
