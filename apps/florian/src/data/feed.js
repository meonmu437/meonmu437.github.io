// 퀸스 스케이팅: 테오가 운영하는 myrtle.moves 계정의 게시물.
// 모든 문장은 { en, ko } 언어 병기. spot은 필터용 구분, tone은 미디어 배경색 계열.

export const ACCOUNT = {
	handle: 'myrtle.moves',
	name: 'Myrtle Moves',
	initials: 'TP',
	bio: {
		en: 'Every spot, every crew, every bail.',
		ko: '모든 스팟, 모든 크루, 모든 넘어짐.',
	},
	line2: { en: 'Jams and new walls in the DMs.', ko: '잼과 새 벽 소식은 DM으로.' },
	owner: '운영: 테오(마테오 페냐)',
};

export const FILTERS = [
	{ id: 'all', label: '전체' },
	{ id: 'school', label: '학교' },
	{ id: 'street', label: '동네' },
	{ id: 'home', label: '집' },
];

export const POSTS = [
	{
		id: 'lot',
		spot: 'school',
		tone: 'lime',
		media: 'video',
		scene: '텅 빈 주차장, 경사로 위로 뜬 보드',
		caption: { en: 'FINALLY. 🔥🔥🔥', ko: '드디어.' },
		likes: 2140,
		time: '23분 전',
		comments: [
			{ user: 'x_marks_queens', en: 'Cut the scream. ✂️', ko: '비명 잘라.' },
			{ user: 'zofia.nowak', en: 'Mom does NOT need to see this one. 😬📵', ko: '엄마는 이거 보면 안 돼.' },
			{ user: 'kuba_rolls', en: 'Teach me the landing!! 🤩🛹', ko: '착지 가르쳐 줘!' },
		],
	},
	{
		id: 'tracks',
		spot: 'street',
		tone: 'pink',
		media: 'photo',
		scene: '고가 철로 아래, 줄무늬로 떨어지는 햇빛 위를 지나가는 보드 그림자',
		caption: { en: 'M train says hi. Light’s free. 🚇✨', ko: 'M 열차가 인사하네. 빛은 공짜.' },
		likes: 987,
		time: '2시간 전',
		comments: [
			{ user: 'ridgewood.wall.watch', en: 'Golden hour under the tracks. Respect. 🌇', ko: '고가 아래 골든아워. 인정.' },
			{ user: 'x_marks_queens', en: 'Still no ticket needed. 🎫', ko: '여전히 표는 필요 없지.' },
		],
	},
	{
		id: 'rail',
		spot: 'school',
		tone: 'burgundy',
		media: 'video',
		scene: '3층 계단 난간, 미끄러지다 끊기는 화면',
		caption: { en: 'Stair rail 1, Flo’s knee 0. Wait, reverse that. 💀🩹', ko: '계단 난간 1, 플로 무릎 0. 아니다, 반대로.' },
		likes: 1522,
		time: '어제',
		comments: [
			{ user: 'ms.dorothys.fries', en: 'Ice. Now. Both knees. 🧊💛', ko: '얼음찜질. 지금 당장. 두 무릎 다.' },
			{ user: 'zofia.nowak', en: 'Told you. Told you twice. 🙄', ko: '내가 말했지. 두 번이나.' },
			{ user: 'mr.hassan.bodega', en: 'Bandages are by the register. 🩹', ko: '밴드는 계산대 옆에 있다.' },
		],
	},
	{
		id: 'parade',
		spot: 'home',
		tone: 'char',
		media: 'video',
		scene: '유아차를 밀며 한 손으로 달리는 보드, 등에 매달린 꼬마, 뒤따르는 작은 보드',
		caption: { en: 'Morning parade. Same block, same time. 📣🛹', ko: '아침 퍼레이드. 같은 블록, 같은 시간.' },
		likes: 3310,
		time: '이틀 전',
		comments: [
			{ user: 'iskra.kitchen.ridgewood', en: 'Maja says SHE is the one on his back. 🥹❤️', ko: '마야가 등에 있는 게 자기래요.' },
			{ user: 'ridgewood.wall.watch', en: 'Best show on the block, honestly. 👏', ko: '솔직히 이 동네 최고의 쇼.' },
		],
	},
	{
		id: 'x',
		spot: 'street',
		tone: 'lime',
		media: 'photo',
		scene: '다리 밑 벽에 남은 삐뚤어진 X 하나',
		caption: { en: 'Who draws these? Anyone? 👀', ko: '이거 누가 그리는 거야? 아는 사람?' },
		likes: 764,
		time: '3일 전',
		comments: [
			{ user: 'x_marks_queens', en: 'Not me. Swear. 🤞', ko: '난 아니야. 맹세.' },
			{ user: 'myrtle.moves', en: 'No clue. Seriously. Zero. 🤐😂', ko: '진짜 몰라. 하나도.' },
			{ user: 'ridgewood.wall.watch', en: 'Third one this month. 👀🧱', ko: '이번 달 세 번째.' },
		],
	},
	{
		id: 'donut',
		spot: 'school',
		tone: 'pink',
		media: 'video',
		scene: '보안검색대 앞, 도넛 봉지를 든 손과 지각증을 쓰는 큰 손',
		caption: { en: 'The donut effect, live. Lecture: shorter. 🍩🚨', ko: '도넛 효과 생중계. 잔소리: 짧아짐.' },
		likes: 1876,
		time: '4일 전',
		comments: [
			{ user: 'ms.dorothys.fries', en: 'Officer Davis has a type. 🍩😂', ko: '데이비스 경관은 취향이 확고해.' },
			{ user: 'mr.hassan.bodega', en: 'That’s my bag. Pay your tab. 🧾🐈', ko: '그거 우리 가게 봉지네. 외상값 갚아.' },
		],
	},
];
