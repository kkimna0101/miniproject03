💄 Beauty Shop Project (React)
사용자 편의성을 강조한 뷰티 커머스 웹 사이트 프로젝트입니다. 카테고리 필터링, 검색, 찜 목록 관리 등 실질적인 쇼핑몰의 핵심 기능을 구현했습니다.

🚀 주요 기능 (Main Features)

1. 상품 리스트 및 필터링 (Shop Page)
   카테고리 필터링: Lip, Eye, Face 등 메뉴 클릭 시 해당 카테고리 상품만 실시간으로 출력됩니다.

동적 정렬: 인기순, 상품명순, 가격순(낮은/높은) 등 선택한 기준에 따라 상품 리스트가 즉시 정렬됩니다.

정렬 상태 시각화: 현재 선택된 정렬 기준과 카테고리에 on 클래스를 부여하여 사용자에게 직관적인 피드백을 제공합니다.

2. 찜 목록 관리 (Likes Page)
   실시간 카운팅: 찜한 상품의 총 개수를 상단 헤더에 동적으로 표시합니다.

개별 삭제 및 찜 취소: toggleLike 함수를 통해 리스트에서 즉시 상품을 제거할 수 있습니다.

일괄 처리 기능:

선택 항목 삭제: 체크박스로 선택한 여러 상품을 한꺼번에 삭제합니다.

전체 삭제: 버튼 클릭 한 번으로 모든 찜 목록을 초기화합니다.

체크박스 로직: 전체 선택 및 개별 선택 로직을 구현하여 관리 편의성을 높였습니다.

3. 검색 및 필터 (Search Page)
   키워드 검색: 입력창에 검색어 입력 시 관련 상품을 필터링합니다.

추천 해시태그: 인기 키워드(#틴트, #립스틱 등) 클릭 시 해당 키워드로 즉시 검색이 실행됩니다.

에러 핸들링: 태그 클릭 시 함수 참조 오류를 방지하고 검색 상태와 인풋 값을 동기화했습니다.

4. 디자인 및 UX (UI/UX)
   화면 흔들림 방지: 카테고리 전환 시 스크롤바 생성/소멸로 인한 레이아웃 밀림 현상을 scrollbar-gutter: stable 속성으로 해결했습니다.

드래그 금지: 불필요한 텍스트 선택을 방지하기 위해 user-select: none을 전역 적용했습니다. (입력창 등 필수 영역 제외)

반응형 푸터: 이미지 기반의 기업 정보, 고객센터, 은행 정보를 포함한 고급스러운 베이지톤 푸터를 구현했습니다.

🛠 기술 스택 (Tech Stack)
Library: React (v18+)

State Management: React Hooks (useState)

Icons: react-icons (IoIos, Fa)

Styling: CSS3 (Flexbox, Grid, Component-based CSS)

📁 프로젝트 구조 (Folder Structure)
Plaintext

src/
┣ assets/api/ # 상품 및 메뉴 데이터 (JSON/JS)
┣ components/
┃ ┣ common/ # Header, Footer, ShopList (공통 컴포넌트)
┃ ┣ shop/ # MenuList, MenuLi (쇼핑 페이지 전용)
┃ ┗ likes/ # LikesHeader, LikesTable, LikesRow (찜 페이지 전용)
┣ pages/
┃ ┣ Shop.jsx # 상품 목록 및 정렬/필터 페이지
┃ ┗ Likes.jsx # 찜 목록 관리 페이지
┣ App.js # 라우팅 및 전역 상태 관리
┗ style.css # 전역 및 컴포넌트 스타일
💡 실행 방법
의존성 설치

Bash

npm install
아이콘 라이브러리 설치 (미설치 시)

Bash

npm i react-icons
로컬 서버 실행

Bash

npm start
