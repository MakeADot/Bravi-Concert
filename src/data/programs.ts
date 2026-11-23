export type ProgramItem = {
  id: number;
  title: string;
  source: string;
  note?: string;
};

const programsBySession: Record<string, ProgramItem[]> = {
  '11-18': [
    { id: 1, title: '마중', source: '윤학준' },
    { id: 2, title: 'Libertango', source: '피아졸라' },
    { id: 3, title: 'A time for us', source: '영화 「로미오와 줄리엣」 OST' },
    {
      id: 4,
      title: '사랑의 찬가',
      source: '에디트 피아프',
      note: '2024 파리 올림픽 개막식 삽입곡',
    },
    { id: 5, title: 'Czardas', source: '몬티' },
    { id: 6, title: '항구의 겨울', source: '피아졸라', note: '부에노스아이레스의 사계 中' },
    { id: 7, title: '시편 24', source: '소마트리오' },
    { id: 8, title: 'Reality', source: '영화 「라붐」 OST' },
    { id: 9, title: 'Finale', source: '엔니오 모리코네' },
  ],
  '11-25': [
    { id: 1, title: 'Last Carnival', source: '어쿠스틱 카페' },
    { id: 2, title: 'G선상의 아리아', source: '바흐' },
    { id: 3, title: '피아노 5중주 : 1악장 & 2악장', source: '슈만' },
    { id: 4, title: '피아노 5중주 : 3악장 & 4악장', source: '슈만' },
    { id: 5, title: '넬라판타지아 (Gabriel\'s Oboe)', source: '영화 「미션」 OST' },
    { id: 6, title: '사운드 오브 뮤직 메들리', source: '영화 「사운드 오브 뮤직」' },
    { id: 7, title: '사랑의 인사', source: '엘가' },
  ],
};

export function findPrograms(sessionId: string | undefined) {
  if (!sessionId) return [];
  return programsBySession[sessionId] ?? [];
}
