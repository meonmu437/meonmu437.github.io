// 집과 다락(블랙북): 건물 단면, 다락 속 물건, 가족 메모, 등굣길.

export const FLOORS = [
	{ id: 'attic', level: '3층', name: '다락', text: '식당 창고. 천장이 낮고 계단이 삐걱거린다. 플로가 아무한테도 말하지 않은 아지트.', here: true },
	{ id: 'home', level: '2층', name: '우리 집', text: '노바크 가족 일곱 식구가 산다. 계단은 이 집 현관 앞을 지나간다.' },
	{ id: 'shop', level: '1층', name: 'ISKRA Polish Kitchen', text: '엄마가 홀을, 아빠가 주방을 맡은 폴란드 식당. 새벽부터 밤까지 불이 켜져 있다.' },
];

export const ATTIC_ITEMS = [
	{
		id: 'stuff',
		name: '쌓인 물건들',
		sub: '창고 한가운데',
		text: '밀가루 포대, 피클 병, 비트 통조림 상자, 다리가 부러진 식당 의자, 크리스마스 장식 상자. 공기에서는 늘 딜 피클과 먼지 냄새가 난다.',
	},
	{
		id: 'corner',
		name: '창가 구석 자리',
		sub: '상자로 막은 한 평',
		text: '상자를 밀어 벽처럼 세운 구석이다. 닳은 쿠션 하나, 뒤집어 놓은 우유 상자 책상, 작은 건전지 램프가 전부다.',
		note: { en: 'Not much. But it’s mine.', ko: '별건 없어. 그래도 내 자리야.' },
	},
	{
		id: 'beam',
		name: '대들보 뒷면',
		sub: '눈에 안 띄는 쪽',
		text: '아무도 보지 않는 쪽 면에 연습한 X가 빼곡하다. 페인트 냄새가 아래층까지 내려가지 않도록 이곳에서는 마커로만 그린다.',
	},
	{
		id: 'window',
		name: '뒷창과 비상계단',
		sub: '몰래 드나드는 길',
		text: '뒷창을 열면 바로 녹슨 비상계단이다. 계단은 지붕까지 이어져 있고, 플로는 이쪽으로 드나든다.',
		note: { en: 'Front door’s for people who want to be seen. 🪜', ko: '정문은 눈에 띄고 싶은 사람들이나 쓰는 거야.' },
	},
	{ id: 'boombox', name: '아빠의 붐박스', sub: '스티커 투성이', special: 'boombox', text: '' },
	{
		id: 'bucket',
		name: '“sauerkraut” 양동이',
		sub: '아직은 그냥 양동이',
		locked: true,
		text: '라벨만 보면 양배추 절임 양동이다. 안에는 블랙북, 마커, 스프레이 캔, 그리고 검은 마스크가 들어 있다. 엄마가 올라와도 양배추 절임이라고만 생각할 것이다.',
		note: { en: 'Nobody checks the sauerkraut. 🤫', ko: '양배추 절임은 아무도 안 뒤져.' },
	},
];

export const BACK_PAGE = [
	{ id: 'p1', tone: 'lime', scene: '고가 철로 옆 벽, 삐뚤어진 X', caption: '여기가 첫 번째.' },
	{ id: 'p2', tone: 'pink', scene: '다리 밑 콘크리트 벽, 그늘 속의 X', caption: '비 오기 전에 찍었다.' },
	{ id: 'p3', tone: 'char', scene: '리지우드, 퀸스의 소방서 앞, 차고 문이 열려 있다', caption: '이건 X가 없다.' },
];

export const FAMILY = [
	{
		id: 'tomasz',
		who: '아빠 토마시',
		role: '주방 총괄',
		text: '속으로는 첫째가 언젠가 주방을 물려받길 바란다. 그 얘기만 나오면 플로는 화제를 바꾼다.',
		note: { en: 'Anyway, Kuba needs a new helmet. 🪖', ko: '아무튼 쿠바 헬멧 새로 사야 해.' },
		tone: 'paper',
	},
	{
		id: 'agnieszka',
		who: '엄마 아그니에슈카',
		role: '홀과 계산대',
		text: '걱정과 자랑 사이를 오간다. 작년 경찰서에 불려 간 뒤로는 손톱 밑 페인트만 봐도 성호를 긋는다.',
		tone: 'pink',
	},
	{
		id: 'zofia',
		who: '조피아 (14)',
		role: '8학년, 여동생',
		text: '플로에게 잔소리를 제일 많이 하고 거짓말은 제일 빨리 잡는다. 그래도 부모님 앞에서는 가끔 덮어 준다.',
		tone: 'lime',
	},
	{
		id: 'kuba',
		who: '쿠바 (11)',
		role: '6학년, 남동생',
		text: '스케이트를 배우고 싶어서 졸졸 따라다닌다. 플로 본인은 난간을 타면서 쿠바한테는 헬멧부터 씌운다.',
		tone: 'paper',
	},
	{
		id: 'maja',
		who: '마야 (7)',
		role: '2학년, 막내 바로 위',
		text: '수다쟁이에 고자질쟁이. 과자 하나만 주면 플로의 비밀이라도 팔아넘긴다.',
		tone: 'lime',
	},
	{
		id: 'antek',
		who: '안테크 (2)',
		role: '막내',
		text: '플로가 제일 많이 안고 다니는 아이. 틈만 나면 형의 보드 위에 올라탄다.',
		tone: 'burgundy',
	},
];

export const ROUTE = [
	{ place: '어린이집', who: '안테크는 유아차에 태워서 한 손으로 밀며' },
	{ place: '초등학교', who: '마야는 등에 매달고, 쿠바는 자기 보드로 뒤따라온다' },
	{ place: '중학교', who: '조피아는 이 행렬이 창피해서 다른 길로 간다' },
	{ place: '머틀 정문', who: '종 치기 직전, 미끄러져 들어간다' },
];
