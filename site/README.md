# SMU-SOFTWARE · 홈페이지 리뉴얼 V0.2

## 실행
1. 팀 저장소의 site/ 폴더를 엽니다.
2. index.html을 브라우저에서 열거나 Live Server로 실행합니다. 별도 설치, 빌드, DB는 필요 없습니다.

## 구성
- index.html: 메인 페이지
- pages/: 학과 안내, 진로, 교수 및 연구실, 교육과정 및 학사일정, 공지사항 (총 5개 서브페이지)
- css/: 공통 디자인 및 메인 레이아웃
- js/: 네비게이션, TOP, 교육과정 필터, 월별 달력, 공지 검색
- data/curriculum.js: 브라우저용 2026학년도 교육과정 스냅샷
- data/curriculum.json: 동일 데이터의 편집·교환용 JSON (변경 시 JS 데이터도 동기화 필요)
- assets/images/: AI 생성 시안에서 추출한 WebP 이미지

## 출처 및 제한
정보 확인일: 2026-12-03. 실제 학교 사이트가 아니라 별도 로컬 시안입니다.
- 학과 원본: https://software.smu.ac.kr/software/index.do
- 교육과정: https://software.smu.ac.kr/software/admission/curriculum.do?srShyr=all&srSust=01689&srYear=2026 (43개 학년·학기별 교과목 항목; 전공체험은 두 학기에 각각 표시)
- 교수: https://software.smu.ac.kr/software/faculty/faculty.do
- 연구실: https://software.smu.ac.kr/software/laboratory/laboratory.do
- 교육목표: https://software.smu.ac.kr/software/intro/objective.do
- 학과장 인사말: https://software.smu.ac.kr/software/intro/greetings.do
- 학과공지: https://software.smu.ac.kr/software/community/notice.do (메인 공지 4개 요약, 원문 링크)
- 상명공지: https://software.smu.ac.kr/software/community/sm_notice.do (공식 통합검색 링크 안내만 제공, 실시간 연결 안 됨)
- 학사일정: https://software.smu.ac.kr/software/admission/calendar.do (월별 날짜 UI 및 원본 링크, 실제 일정 데이터 미연동)
- 샘물포털: https://portal.smu.ac.kr/ (로그인 이후 세부 URL 미확인)
- 입학처: https://admission.smu.ac.kr/_cheonan/

## 디자인 및 구현 결정
- 5번 시안의 학생 협업 장면을 이미지로 재사용하고 3번 시안의 소개 문구를 실제 HTML 텍스트로 구성했습니다. 이미지 속 원래 텍스트를 제외하도록 오른쪽 부분을 잘라 사용했습니다.
- 네이비·인디고·보라색의 절제된 디자인, 반응형 헤더와 카드.
- 학과연혁, 졸업작품전, SW중심대학사업단은 메뉴에서 제외했습니다.
- 교수 7명 중 공개 연구실이 확인된 2명만 연구실 링크가 있습니다. 사진 대신 이니셜을 사용하고 실제 전화번호·이메일은 예시 값으로 대체했습니다.
- 학사일정은 공식 일정과 샘물포털 입구로 연결합니다. 학과 소식, 명예교수, SM-CDR, 취업 정보, 포토갤러리는 원본 페이지로 연결합니다.
- 진로 설명 및 관련 과목 연결은 안내용으로 작성했으며 취업 성과를 보장하지 않습니다. 이미지들은 실제 학교 사진이 아닙니다.
- 외부 링크는 인터넷 필요. Pretendard 외부 폰트는 연결 실패 시 시스템 폰트로 대체됩니다.


## 과제 조건 및 배포
- 안내문(2026-2학기 안 B)의 4~6쪽 규격에 맞춰 메인 포함 6쪽을 구성했습니다.
- 정적 배포 경로: 저장소의 site/ → smu.ai.kr. 실제 팀별 배포 URL은 확인되지 않았습니다.
- 기획안은 docs/기획안.md, 별도 제출 보고서는 저장소에 넣지 않습니다.
- AI 생성 이미지 출처: ChatGPT, 2026-12-03. 워드마크는 자체 문자 표기입니다.
- 로컬 브라우저에서 교육과정 필터, 연구실 앵커, 달력 월 이동과 공지 검색 링크 적용을 확인했습니다.
