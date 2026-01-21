import { Link } from 'react-router-dom';

const Navi = () => {
    return (
        <nav className="nav">
            <ul className="gnb">
                <li>Brand</li>
                <li>LookBook</li>
                <li>
                    <Link to="/">Shop</Link>
                </li>
                <li>Event</li>
                <li>Community</li>
            </ul>
        </nav>
    );
};

export default Navi;
