// Mock Library 시뮬레이션용 도서 데이터 (PDF 기반 한국 대표 작가 및 작품)
const mockBooks = [
    { id: 1, title: "토지", author: "박경리", isAvailable: true, callNumber: "813.6 박14토", location: "5층 문학자료실 A-01 책장" },
    { id: 2, title: "김약국의 딸들", author: "박경리", isAvailable: true, callNumber: "813.6 박14김", location: "5층 문학자료실 A-01 책장" },
    { id: 3, title: "태백산맥", author: "조정래", isAvailable: false, callNumber: "813.6 조74태", location: "5층 문학자료실 A-05 책장" },
    { id: 4, title: "아리랑", author: "조정래", isAvailable: true, callNumber: "813.6 조74아", location: "5층 문학자료실 A-05 책장" },
    { id: 5, title: "한강", author: "조정래", isAvailable: true, callNumber: "813.6 조74한", location: "5층 문학자료실 A-06 책장" },
    { id: 6, title: "삼포 가는 길", author: "황석영", isAvailable: true, callNumber: "813.6 황53삼", location: "5층 문학자료실 B-02 책장" },
    { id: 7, title: "장길산", author: "황석영", isAvailable: true, callNumber: "813.6 황53장", location: "5층 문학자료실 B-02 책장" },
    { id: 8, title: "바리데기", author: "황석영", isAvailable: false, callNumber: "813.6 황53바", location: "5층 문학자료실 B-03 책장" },
    { id: 9, title: "그 많던 싱아는 누가 다 먹었을까", author: "박완서", isAvailable: true, callNumber: "813.6 박65그", location: "5층 문학자료실 B-07 책장" },
    { id: 10, title: "나목", author: "박완서", isAvailable: false, callNumber: "813.6 박65나", location: "5층 문학자료실 B-07 책장" },
    { id: 11, title: "광장", author: "최인훈", isAvailable: true, callNumber: "813.6 최69광", location: "5층 문학자료실 C-03 책장" },
    { id: 12, title: "구운몽", author: "최인훈", isAvailable: true, callNumber: "813.6 최69구", location: "5층 문학자료실 C-03 책장" },
    { id: 13, title: "당신들의 천국", author: "이청준", isAvailable: true, callNumber: "813.6 이83당", location: "5층 문학자료실 C-08 책장" },
    { id: 14, title: "서편제", author: "이청준", isAvailable: true, callNumber: "813.6 이83서", location: "5층 문학자료실 C-08 책장" },
    { id: 15, title: "무진기행", author: "김승옥", isAvailable: true, callNumber: "813.6 김56무", location: "5층 문학자료실 D-01 책장" },
    { id: 16, title: "서울 1964년 겨울", author: "김승옥", isAvailable: false, callNumber: "813.6 김56서", location: "5층 문학자료실 D-01 책장" },
    { id: 17, title: "난장이가 쏘아올린 작은 공", author: "조세희", isAvailable: true, callNumber: "813.6 조54난", location: "5층 문학자료실 D-05 책장" },
    { id: 18, title: "우리들의 일그러진 영웅", author: "이문열", isAvailable: true, callNumber: "813.6 이38우", location: "5층 문학자료실 E-02 책장" },
    { id: 19, title: "사람의 아들", author: "이문열", isAvailable: true, callNumber: "813.6 이38사", location: "5층 문학자료실 E-02 책장" },
    { id: 20, title: "엄마를 부탁해", author: "신경숙", isAvailable: false, callNumber: "813.6 신14엄", location: "5층 문학자료실 E-08 책장" },
    { id: 21, title: "외딴방", author: "신경숙", isAvailable: true, callNumber: "813.6 신14외", location: "5층 문학자료실 E-08 책장" },
    { id: 22, title: "살인자의 기억법", author: "김영하", isAvailable: true, callNumber: "813.6 김64살", location: "5층 문학자료실 F-01 책장" },
    { id: 23, title: "검은 꽃", author: "김영하", isAvailable: true, callNumber: "813.6 김64검", location: "5층 문학자료실 F-01 책장" },
    { id: 24, title: "새의 선물", author: "은희경", isAvailable: true, callNumber: "813.6 은93새", location: "5층 문학자료실 F-05 책장" },
    { id: 25, title: "타인에게 말 걸기", author: "은희경", isAvailable: true, callNumber: "813.6 은93타", location: "5층 문학자료실 F-05 책장" },
    { id: 26, title: "채식주의자", author: "한강", isAvailable: false, callNumber: "813.6 한12채", location: "5층 문학자료실 G-01 책장" },
    { id: 27, title: "소년이 온다", author: "한강", isAvailable: true, callNumber: "813.6 한12소", location: "5층 문학자료실 G-01 책장" },
    { id: 28, title: "작별하지 않는다", author: "한강", isAvailable: true, callNumber: "813.6 한12작", location: "5층 문학자료실 G-01 책장" },
    { id: 29, title: "7년의 밤", author: "정유정", isAvailable: false, callNumber: "813.6 정66칠", location: "5층 문학자료실 G-04 책장" },
    { id: 30, title: "종의 기원", author: "정유정", isAvailable: true, callNumber: "813.6 정66종", location: "5층 문학자료실 G-04 책장" },
    { id: 31, title: "두근두근 내 인생", author: "김애란", isAvailable: true, callNumber: "813.6 김63두", location: "5층 문학자료실 H-02 책장" },
    { id: 32, title: "비행운", author: "김애란", isAvailable: true, callNumber: "813.6 김63비", location: "5층 문학자료실 H-02 책장" },
    { id: 33, title: "쇼코의 미소", author: "최은영", isAvailable: true, callNumber: "813.6 최68쇼", location: "5층 문학자료실 H-05 책장" },
    { id: 34, title: "밝은 밤", author: "최은영", isAvailable: false, callNumber: "813.6 최68밝", location: "5층 문학자료실 H-05 책장" },
    { id: 35, title: "보건교사 안은영", author: "정세랑", isAvailable: true, callNumber: "813.6 정53보", location: "5층 문학자료실 I-01 책장" },
    { id: 36, title: "시선으로부터,", author: "정세랑", isAvailable: true, callNumber: "813.6 정53시", location: "5층 문학자료실 I-01 책장" },
    { id: 37, title: "위저드 베이커리", author: "구병모", isAvailable: true, callNumber: "813.6 구44위", location: "5층 문학자료실 I-04 책장" },
    { id: 38, title: "파과", author: "구병모", isAvailable: false, callNumber: "813.6 구44파", location: "5층 문학자료실 I-04 책장" },
    { id: 39, title: "우리가 빛의 속도로 갈 수 없다면", author: "김초엽", isAvailable: true, callNumber: "813.6 김85우", location: "5층 문학자료실 J-02 책장" },
    { id: 40, title: "지구 끝의 온실", author: "김초엽", isAvailable: true, callNumber: "813.6 김85지", location: "5층 문학자료실 J-02 책장" },
    { id: 41, title: "아몬드", author: "손원평", isAvailable: true, callNumber: "813.6 손66아", location: "5층 문학자료실 J-05 책장" },
    { id: 42, title: "천 개의 파랑", author: "천선란", isAvailable: true, callNumber: "813.6 천53천", location: "5층 문학자료실 K-01 책장" },
    { id: 43, title: "일의 기쁨과 슬픔", author: "장류진", isAvailable: true, callNumber: "813.6 장29일", location: "5층 문학자료실 K-04 책장" },
    { id: 44, title: "달까지 가자", author: "장류진", isAvailable: false, callNumber: "813.6 장29달", location: "5층 문학자료실 K-04 책장" },
    { id: 45, title: "무궁화꽃이 피었습니다", author: "김진명", isAvailable: true, callNumber: "813.6 김78무", location: "5층 문학자료실 L-01 책장" },
    { id: 46, title: "고구려", author: "김진명", isAvailable: true, callNumber: "813.6 김78고", location: "5층 문학자료실 L-01 책장" },
    { id: 47, title: "대도시의 사랑법", author: "박상영", isAvailable: true, callNumber: "813.6 박52대", location: "5층 문학자료실 L-05 책장" }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const resultsList = document.getElementById('results-list');
    const resultsHeader = document.getElementById('results-header');
    const resultCount = document.getElementById('result-count');

    function renderEmptyState(message) {
        resultsList.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-magnifying-glass" style="font-size: 48px; color: #cbd5e1; margin-bottom: 16px;"></i>
                <p>${message}</p>
            </div>
        `;
    }

    function createBookCard(book) {
        const statusClass = book.isAvailable ? 'status-available' : 'status-borrowed';
        const statusText = book.isAvailable ? '대출 가능' : '대출 중';

        return `
            <div class="book-card">
                <div class="book-header">
                    <h3 class="book-title">${book.title}</h3>
                    <span class="status-badge ${statusClass}">
                        ${statusText}
                    </span>
                </div>
                <div class="book-author">${book.author}</div>
                
                <div class="location-info">
                    <div class="info-row">
                        <i class="ph ph-books"></i>
                        <div class="info-content">
                            <span class="info-label">청구기호 (일련번호)</span>
                            <span class="info-value">${book.callNumber}</span>
                        </div>
                    </div>
                    <div class="info-row">
                        <i class="ph ph-map-pin"></i>
                        <div class="info-content">
                            <span class="info-label">책장 위치</span>
                            <span class="info-value">${book.location}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function handleSearch(e) {
        e.preventDefault();
        const query = searchInput.value.trim().toLowerCase();

        if (query === '') {
            resultsHeader.classList.add('hidden');
            renderEmptyState('찾고 싶은 도서명이나 저자를 검색해보세요.');
            return;
        }

        // Filter mock data
        const results = mockBooks.filter(book => 
            book.title.toLowerCase().includes(query) || 
            book.author.toLowerCase().includes(query)
        );

        // Update UI
        resultsHeader.classList.remove('hidden');
        resultCount.textContent = results.length;

        if (results.length === 0) {
            renderEmptyState('검색 결과가 없습니다.');
        } else {
            resultsList.innerHTML = results.map(createBookCard).join('');
        }
    }

    searchForm.addEventListener('submit', handleSearch);
});
