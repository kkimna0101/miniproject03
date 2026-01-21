import { Link } from 'react-router-dom';
import Navi from './Navi';
import Icons from './Icons';
import './style.css';

const Header = () => {
    return (
        <header id="header">
            <div className="inner">
                <h1>
                    <Link to="/">
                        <img src="./images/logo.png" alt="하트퍼센트" />
                    </Link>
                </h1>
                <Navi />
                <Icons />
            </div>
        </header>
    );
};

export default Header;
