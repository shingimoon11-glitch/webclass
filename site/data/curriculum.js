// 2026학년도 공식 교육과정 전체보기 스냅샷
const COURSES = [
  {
    "grade": 1,
    "semester": 1,
    "code": "HBJO2173",
    "name": "컴퓨터프로그래밍Ⅰ(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 1,
    "code": "HBJO2193",
    "name": "소프트웨어개론(SW)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 1,
    "code": "HBJO2216",
    "name": "확률통계(Flip)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 1,
    "code": "HBJO2230",
    "name": "컴퓨터프로그래밍실습I(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 1,
    "code": "HBJO2237",
    "name": "전공체험(소프트웨어학과)",
    "credit": 2,
    "hours": 2,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 2,
    "code": "HBJO2161",
    "name": "컴퓨터프로그래밍Ⅱ(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 2,
    "code": "HBJO2225",
    "name": "컴퓨터프로그래밍실습Ⅱ(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 2,
    "code": "HBJO2237",
    "name": "전공체험(소프트웨어학과)",
    "credit": 2,
    "hours": 2,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 2,
    "code": "HBJW0001",
    "name": "이산수학",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 1,
    "semester": 2,
    "code": "HBJW0008",
    "name": "웹프로그래밍 및 AI에이전트 활용",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 1,
    "code": "HBJO2122",
    "name": "컴퓨터구조",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 1,
    "code": "HBJO2177",
    "name": "객체지향프로그래밍",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 1,
    "code": "HBJO2226",
    "name": "데이터구조실습(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 1,
    "code": "HBJW0006",
    "name": "데이터구조(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 1,
    "code": "HBJW0012",
    "name": "리눅스프로그래밍(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 2,
    "code": "HBJO2179",
    "name": "알고리즘(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 2,
    "code": "HBJO2184",
    "name": "데이터베이스",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 2,
    "code": "HBJO2209",
    "name": "모바일프로그래밍",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 2,
    "code": "HBJO2227",
    "name": "알고리즘실습(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 2,
    "semester": 2,
    "code": "HBJO2239",
    "name": "선형대수학",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2174",
    "name": "운영체제(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2178",
    "name": "네트워크(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2186",
    "name": "프로그래밍트레이닝(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2223",
    "name": "소프트웨어공학(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2224",
    "name": "컴퓨터그래픽스(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJO2236",
    "name": "인공지능(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 1,
    "code": "HBJW0021",
    "name": "인간-컴퓨터 상호작용(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBCD0005",
    "name": "취업과창업(공과대학)",
    "credit": 1,
    "hours": 1,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO0052",
    "name": "웹서버프로그래밍(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO0053",
    "name": "영상처리(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO2205",
    "name": "임베디드IoT프로그래밍(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO2219",
    "name": "데이터과학개론(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO2222",
    "name": "소프트웨어프로젝트(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJO2235",
    "name": "심층학습(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 3,
    "semester": 2,
    "code": "HBJW0018",
    "name": "정보보호(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 1,
    "code": "HBJO2175",
    "name": "소프트웨어캡스톤디자인Ⅰ",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 4,
    "semester": 1,
    "code": "HBJO2218",
    "name": "병렬프로그래밍(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 1,
    "code": "HBJO2232",
    "name": "컴퓨터비전(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 1,
    "code": "HBJO2238",
    "name": "시계열 데이터 분석 및 예측",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 2,
    "code": "HBJO2196",
    "name": "소프트웨어캡스톤디자인Ⅱ",
    "credit": 3,
    "hours": 3,
    "type": "1전선"
  },
  {
    "grade": 4,
    "semester": 2,
    "code": "HBJO2207",
    "name": "지능형소프트웨어(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 2,
    "code": "HBJO2231",
    "name": "고성능컴퓨팅(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  },
  {
    "grade": 4,
    "semester": 2,
    "code": "HBJW0022",
    "name": "소프트웨어특강(PBL)",
    "credit": 3,
    "hours": 3,
    "type": "1전심"
  }
];
