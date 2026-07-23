/* ============================================================
   운동 체크 앱 — 프로그램 데이터
   이 파일만 고치면 운동 내용이 바뀝니다. 앱 코드는 건드릴 필요 없습니다.
   ============================================================ */

/* 프로그램 시작일 (이 날짜부터 주차를 계산합니다) */
const START_DATE = '2026-08-01';

/* ── 주차별 목표 ────────────────────────────────────────────
   key = 그 주의 월요일 날짜. 적응기에는 조금씩만 올립니다.
   cardio = 유산소 분, sets = 근력 세트 수                    */
const WEEK_GOALS = [
  { from: '2026-07-27', label: '시작',   cardio: 20, sets: 0 },
  { from: '2026-08-03', label: '1주차', cardio: 15, sets: 1 },
  { from: '2026-08-10', label: '2주차', cardio: 18, sets: 1 },
  { from: '2026-08-17', label: '3주차', cardio: 20, sets: 2 },
  { from: '2026-08-24', label: '4주차', cardio: 22, sets: 2 },
  { from: '2026-08-31', label: '5주차', cardio: 25, sets: 2 },
  { from: '2026-09-07', label: '6주차', cardio: 25, sets: 2 },
  { from: '2026-09-14', label: '7주차', cardio: 28, sets: 3 },
  { from: '2026-09-21', label: '8주차', cardio: 28, sets: 3 },
  { from: '2026-09-28', label: '9주차', cardio: 30, sets: 3 }
];

/* ── 요일별 프로그램 (0=일 … 6=토) ─────────────────────────── */
const PROGRAM = {
  1: {
    tone: 'hard', level: 3, dayName: '월요일',
    cardio: '로잉 인터벌',
    detail: '2분 3단계 → 1분 5단계 반복',
    gauge: 'SPM 22 → 26',
    minutes: 'week',
    // 인터벌 한 사이클 = a + b. 세트 수는 목표 시간에서 자동 계산됩니다.
    interval: {
      a: { sec: 120, label: '보통 · 3단계', tone: 'steady' },
      b: { sec:  60, label: '빠르게 · 5단계', tone: 'push' }
    },
    strength: 'upperA',
    gear: 'rowing'
  },
  2: {
    tone: 'mid', level: 2, dayName: '화요일',
    cardio: '트레드밀 경사 걷기',
    detail: '경사 6~8% · 4.5~5.0 km/h',
    gauge: '대화가 가능한 속도',
    minutes: 'week',
    strength: 'lower',
    gear: null
  },
  3: {
    tone: 'mid', level: 2, dayName: '수요일',
    cardio: '로잉 일정속도',
    detail: '저항 3~4단계 고정 · 끊지 않고',
    gauge: 'SPM 20~22',
    minutes: 'week',
    strength: 'core',
    gear: 'rowing'
  },
  4: {
    tone: 'easy', level: 1, dayName: '목요일',
    cardio: '능동 회복',
    detail: '가벼운 걷기 또는 완전 휴식',
    gauge: '숨이 차지 않는 정도',
    minutes: 20,
    strength: 'stretch',
    gear: null
  },
  5: {
    tone: 'hard', level: 3, dayName: '금요일',
    cardio: '로잉 ＋ 트레드밀',
    detail: '로잉 3단계로 절반 ＋ 걷기 절반',
    gauge: 'SPM 20',
    minutes: 'week',
    strength: 'upperB',
    gear: 'rowing'
  },
  6: {
    tone: 'long', level: 2, dayName: '토요일',
    cardio: '장시간 걷기',
    detail: '경사 4~5% · 근력 운동 없음',
    gauge: '천천히 오래',
    minutes: 45,
    strength: null,
    gear: null
  },
  0: {
    tone: 'rest', level: 0, dayName: '일요일',
    cardio: '완전 휴식',
    detail: '가족과 산책 정도만',
    gauge: '',
    minutes: 0,
    strength: null,
    gear: null
  }
};

/* ── 근력 동작 ──────────────────────────────────────────────
   timer 가 있으면 앱에 타이머 버튼이 생깁니다 (초 단위)      */
const MOVES = {
  upperA: {
    title: '상체 A · 아령 2kg',
    note: '내릴 때 3초. 가벼운 무게는 속도로 강도를 만듭니다.',
    list: [
      { name: '숄더 프레스',   how: '아령을 귀 옆에서 위로 밀어올리기', caution: '허리를 젖히지 마세요', reps: '15회' },
      { name: '사이드 레터럴', how: '팔을 옆으로 어깨 높이까지',        caution: '반동 금지',            reps: '15회' },
      { name: '벤트오버 로우', how: '상체를 45도 숙이고 아령을 배 옆으로 당기기', caution: '등을 곧게', reps: '15회' },
      { name: '벽 푸시업',     how: '벽을 짚고 팔굽혀펴기',             caution: '익숙해지면 식탁·의자로', reps: '15회' }
    ]
  },
  upperB: {
    title: '상체 B · 아령 2kg',
    note: '내릴 때 3초. 세트 사이 40초 휴식.',
    list: [
      { name: '암 컬',           how: '팔꿈치를 고정하고 아령 들어올리기', caution: '어깨가 앞으로 말리지 않게', reps: '15회' },
      { name: '트라이셉스 킥백', how: '상체를 숙이고 팔을 뒤로 곧게 펴기', caution: '팔꿈치 위치 고정',        reps: '15회' },
      { name: '프론트 레이즈',   how: '팔을 앞으로 어깨 높이까지',         caution: '반동 금지',                reps: '15회' },
      { name: '벽 푸시업',       how: '벽을 짚고 팔굽혀펴기',              caution: '몸통을 일직선으로',        reps: '15회' }
    ]
  },
  lower: {
    title: '하체 · 맨몸',
    note: '무릎이 아프면 그 동작은 빼고 진행하세요.',
    list: [
      { name: '의자 스쿼트', how: '의자에 살짝 앉았다 바로 일어나기', caution: '무릎이 발끝을 넘지 않게', reps: '15회' },
      { name: '힙 브릿지',   how: '누워서 엉덩이를 들어올리고 위에서 2초 정지', caution: '허리가 아니라 엉덩이 힘으로', reps: '15회', timer: 2 },
      { name: '카프 레이즈', how: '벽을 짚고 발뒤꿈치 들기',          caution: '천천히 내리기',           reps: '20회' },
      { name: '뒤로 런지',   how: '의자를 잡고 한쪽씩',               caution: '무릎이 아프면 생략',      reps: '각 8회' }
    ]
  },
  core: {
    title: '코어',
    note: '허리 통증이 오면 그 즉시 중단하세요.',
    list: [
      { name: '데드버그', how: '누워서 팔과 다리를 교차로 뻗기', caution: '허리를 바닥에 붙인 채로', reps: '각 10회' },
      { name: '플랭크',   how: '팔꿈치로 버티기',                caution: '엉덩이가 들리지 않게',    reps: '20초 × 3세트', timer: 20 },
      { name: '버드독',   how: '네발 자세에서 대각선 팔·다리 뻗기', caution: '천천히',                reps: '각 10회' },
      { name: 'AB롤러 벽 롤아웃', how: '벽 앞에 서서 휠을 벽에 대고 위로 굴렸다 돌아오기',
        caution: '무릎 롤아웃은 9월부터. 지금은 서서 하는 것만.', reps: '10회 × 2세트', since: '2026-08-17' }
    ]
  },
  stretch: {
    title: '전신 스트레칭',
    note: '오늘은 쉬는 날입니다. 몸을 풀어주기만 하세요.',
    list: [
      { name: '목·어깨 돌리기',   how: '천천히 크게 원을 그리며', caution: '', reps: '앞뒤 각 10회' },
      { name: '허리 비틀기',      how: '앉거나 누워서 좌우로',    caution: '통증 없는 범위까지만', reps: '각 30초', timer: 30 },
      { name: '햄스트링 스트레칭', how: '다리를 펴고 상체를 천천히 숙이기', caution: '반동 없이', reps: '각 30초', timer: 30 },
      { name: '종아리 스트레칭',  how: '벽을 밀며 뒤꿈치를 바닥에', caution: '', reps: '각 30초', timer: 30 }
    ]
  }
};

/* ── 장비 참고 카드 ───────────────────────────────────────── */
const GEAR = {
  rowing: {
    title: '로잉머신 (자기식)',
    rows: [
      ['월 · 인터벌',   '2분 3단계 → 1분 5단계 반복',   'SPM 22 → 26'],
      ['수 · 일정속도', '3~4단계 고정 · 끊지 않고 쭉',  'SPM 20~22'],
      ['금 · 절반',     '3단계로 절반 (나머지는 걷기)', 'SPM 20']
    ],
    key: '당길 때  ① 다리로 밀기(60%) → ② 몸통 뒤로 → ③ 팔 당기기\n돌아올 때  ① 팔 펴기 → ② 몸통 앞으로 → ③ 무릎 접기',
    tips: [
      '등을 둥글게 말고 팔·허리 힘으로 당기면 요추를 다칩니다. 가슴을 편 채로.',
      '발 스트랩은 단단히 조이세요.',
      '무릎이 불편하면 시트를 끝까지 밀지 말고 3/4 범위까지만.',
      '단계 표기는 기기마다 다릅니다. “대화가 가능한 정도”가 3~4단계입니다.'
    ]
  }
};

/* ── 실패 방지 5규칙 (설정 화면에 표시) ─────────────────────── */
const RULES = [
  '피곤한 날은 “로잉 10분만”. 이것도 출석으로 인정합니다.',
  '하루 빠지는 건 괜찮습니다. 이틀 연속만 피하세요.',
  '시간을 고정하세요. “퇴근 후 아무 때나”는 안 지켜집니다.',
  '운동복과 신발을 러닝머신 옆에 미리 꺼내두세요.',
  '체중은 토요일 아침에만 재세요. 매일 재면 스트레스만 늘어납니다.'
];
