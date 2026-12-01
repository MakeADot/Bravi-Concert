export type Session = {
  id: string;
  path: string;
  date: string;
  dateLabel: string;
  title: string;
  ensemble: string;
  lineup: string;
  feature: string;
  available: boolean;
};

export const series = {
  title: 'FKI Tower Lobby Concert',
  dateRange: '11/18~12/23',
  weekday: '매주 수요일',
  time: '11:50~12:50',
  location: 'FKI타워 1층 로비',
};

export const sessions: Session[] = [
  {
    id: '11-18',
    path: '/11-18',
    date: '2026-11-18',
    dateLabel: '11/18 수',
    title: '3인 3색 겨울 낭만 클래식',
    ensemble: '피아노 3중주',
    lineup: '플루트, 첼로, 피아노',
    feature:
      '플루트, 첼로, 피아노가 만들어내는 세 악기의 조화로운 앙상블을 만나보세요.\n친숙한 영화 음악부터 역동적인 탱고까지, 서로 다른 매력을 지닌 음악을 한 무대에 담았습니다.\n클래식의 섬세함과 다채로운 리듬이 어우러지는 특별한 시간을 경험해 보세요.',
    available: true,
  },
  {
    id: '11-25',
    path: '/11-25',
    date: '2026-11-25',
    dateLabel: '11/25 수',
    title: '굿바이 2026 클래식 세레나데',
    ensemble: '피아노 5중주',
    lineup: '바이올린1, 바이올린2, 비올라, 첼로, 피아노',
    feature:
      '현악 4중주에 피아노가 더해져, 한층 풍성하고 깊어진 다섯 악기의 울림을 들려드립니다.\n슈만의 피아노 5중주를 중심으로, 바흐의 아리아와 사랑받는 영화 음악까지 함께 준비했습니다.\n따뜻한 선율과 함께 2026년 한 해를 돌아보며, 한 해의 끝자락을 여유롭게 즐겨 보세요.',
    available: true,
  },
  {
    id: '12-02',
    path: '/12-02',
    date: '2026-12-02',
    dateLabel: '12/02 수',
    title: '브라스 판타지아 in Christmas',
    ensemble: '금관 5중주',
    lineup: '트럼펫1, 트럼펫2, 호른, 트롬본, 튜바',
    feature:
      '트럼펫, 호른, 트롬본, 튜바가 한데 모여, 로비를 환하게 밝히는 금관 5중주를 선보입니다.\n왕궁의 축전 음악에서 결혼 행진곡과 찬미가를 지나, 크리스마스 메들리로 무대를 잇습니다.\n12월의 첫 수요일, 찬란한 금관 소리와 함께 성탄을 앞둔 한낮을 맞이해 보세요.',
    available: true,
  },
  {
    id: '12-09',
    path: '/12-09',
    date: '2026-12-09',
    dateLabel: '12/09 수',
    title: '첼로 프로포즈',
    ensemble: '첼로, 피아노 2중주',
    lineup: '첼로 독주, 피아노 반주',
    feature: '로비에서 만나는 첼로 클래식 리사이틀. 첼로의 따뜻한 음색으로 녹이는 추운 겨울.',
    available: false,
  },
  {
    id: '12-16',
    path: '/12-16',
    date: '2026-12-16',
    dateLabel: '12/16 수',
    title: '처음 만나는 하프',
    ensemble: '플루트 하프 듀오',
    lineup: '플루트, 하프',
    feature: '대중들에게 낯선 악기인 ‘하프’를 직접 만나보고, 플루트와 하프 선율로 만나는 명곡 리스닝.',
    available: false,
  },
  {
    id: '12-23',
    path: '/12-23',
    date: '2026-12-23',
    dateLabel: '12/23 수',
    title: '재즈 렉처 콘서트',
    ensemble: '재즈 트리오',
    lineup: '재즈 보컬 & 피아노, 콘트라베이스, 기타',
    feature: '자연과 동식물을 주제로 한 재즈로 전하는 힐링. 재즈보컬 교수와 함께하는 렉처 콘서트.',
    available: false,
  },
];

export function findSession(id: string | undefined) {
  return sessions.find((session) => session.id === id);
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sessionDay(session: Session) {
  const [year, month, day] = session.date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function isPastSession(session: Session, now = new Date()) {
  return sessionDay(session) < startOfDay(now);
}

export function isTodaySession(session: Session, now = new Date()) {
  return sessionDay(session).getTime() === startOfDay(now).getTime();
}

export function isSessionOpen(session: Session, now = new Date()) {
  return session.available || isPastSession(session, now);
}
