import './style.css';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="inner">
                <div className="footer-company">
                    <div className="footer-sns">
                        <FaInstagram className="sns-icon" />
                        <FaFacebookF className="sns-icon" />
                    </div>
                    <ul className="company-info">
                        <li>회사명 : (주)더플러스인터렉티브</li>
                        <li>대표이사 : 임희연</li>
                        <li>사업자 등록번호 : 149-86-00046</li>
                        <li>통신판매업 신고 : 제 2016-서울강남-03263 호</li>
                        <li>개인정보보호 책임자 : 윤선아 mamy0821@hanmail.net</li>
                        <li>주소 : 서울특별시 강남구 논현로163길 10 (신사동) 베드로빌딩 2층</li>
                        <li>
                            물류 주소 : 경기도 김포시 고촌읍 벌말로611번길 24 (우 : 10134)
                            더플러스물류센터
                        </li>
                    </ul>
                </div>

                <div className="footer-nav">
                    <h3>ABOUT</h3>
                    <ul>
                        <li>이용약관</li>
                        <li>개인정보처리방침</li>
                        <li>이용안내</li>
                        <li>주문조회</li>
                    </ul>
                </div>

                <div className="footer-info">
                    <div className="info-block">
                        <h3>BANK INFO</h3>
                        <p>기업은행 : 132-104713-04-025</p>
                        <p>예금주 : (주)더플러스 인터렉티브</p>
                    </div>
                    <div className="info-block" style={{ marginTop: '40px' }}>
                        <h3>DELIVERY</h3>
                        <p>CJ대한통운 [배송조회]</p>
                    </div>
                </div>

                <div className="footer-contact">
                    <div className="info-block">
                        <h3>CUSTOMER CENTER</h3>
                        <p className="tel">1544-4778</p>
                        <p>MON - FRI AM 10:00 - PM 18:00</p>
                        <p>LUNCH PM 12:30 - 01:30</p>
                        <p>SAT, SUN, HOLIDAY OFF</p>
                    </div>
                    <div className="info-block" style={{ marginTop: '40px' }}>
                        <h3>PARTNERSHIP</h3>
                        <p>marketing1@heartpercent.co.kr</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
