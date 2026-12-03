// 휴대폰 안 SNS 앱의 계정과 게시물. 플로리안 계정이 홈이고, 나머지는 그가 팔로우하는 계정이다.
// 게시물 필드: tile(타일에 보이는 글), tone(색), en/ko(언어 병기 캡션), title, body, list, tag, hint,
// comments, group(하이라이트 필터), video, locked(잠금), hiddenUntil(다른 게시물을 본 뒤 공개), special.
import { SCHOOL_FACTS, ZONES } from './survival.js';
import { POSTS as MOVES_POSTS } from './feed.js';
import { FLOORS, ATTIC_ITEMS, BACK_PAGE, FAMILY, ROUTE } from './blackbook.js';

export const HOME = 'florian_nowak';

// 바이오 링크. href가 없으면 비활성 상태로 그려진다.
export const LINKS = [
	{ key: 'univers', name: '유니챗', href: 'https://www.univers.chat/character/2476f79b-a9dc-4f2b-8412-cefbec480d48' },
	{ key: 'teapot', name: '티팟', href: 'https://teapotchat.com/character/MntzsvKeMz59QOjyoGq4' },
	{ key: 'elyn', name: '엘린', href: 'https://elyn.ai/characters/eb47af17-5227-40c5-8226-62f70504d818?ref=user_share&sid=bkxXuASI6-U9' },
];

const ZONE_TONES = { ground: 'burgundy', basement: 'char', classrooms: 'lime', top: 'pink', street: 'char' };
const ZONE_GLYPHS = { ground: '🚪', basement: '🏀', classrooms: '🔐', top: '🎨', street: '🥯' };

const family = Object.fromEntries(FAMILY.map((m) => [m.id, m]));

const florian = {
	id: 'florian_nowak',
	name: 'Florian Nowak',
	nav: '플로리안',
	avatar: { kind: 'photo' },
	stats: { followers: '312', following: '48' },
	bio: ['🛹 Myrtle Avenue High School · Queens, New York · 11학년', '🚫 DM 사절. 테오 빼고. 테오도 사실 사절.'],
	highlights: [
		{ label: '동생들', glyph: 'x', story: true },
		{ label: '학교', glyph: '🦦', account: 'myrtle.survival' },
		{ label: '스케이트', glyph: '📹', account: 'myrtle.moves' },
		{ label: '가족', glyph: '🥟', account: 'iskra.kitchen.ridgewood' },
	],
	posts: [
		{ id: 'p1', tone: 'lime', tile: '식탁 위 접시, 김이 나는 피에로기', en: 'Mom’s pierogi. Don’t tell Zofia I took two. 🥟🤫', ko: '엄마의 피에로기. 조피아한테는 두 개 먹은 거 비밀이야.', likes: 41, time: '5일 전', comments: [{ user: 'zofia.nowak', en: 'I counted. Three. 🙄📸', ko: '내가 셌어. 세 개.' }] },
		{ id: 'p2', tone: 'char', tile: 'M 열차 맨 앞 유리창, 다가오는 철로', en: 'Front car. Always. 🚇', ko: '맨 앞 칸. 항상.', likes: 57, time: '6일 전' },
		{ id: 'p3', tone: 'pink', tile: '비가 막 그친 주차장, 번들거리는 아스팔트', en: 'Best smell in Queens. Asphalt after rain. 🌧️', ko: '퀸스 최고의 냄새. 비 그친 직후의 아스팔트.', likes: 38, time: '1주 전' },
		{ id: 'p4', tone: 'burgundy', tile: '교장실 앞 나무 벤치, 이니셜이 새겨진 등받이', en: 'Fourth time this semester. I’m basically staff. 🪑😮‍💨', ko: '이번 학기만 네 번째. 거의 직원이야.', likes: 89, time: '1주 전', comments: [{ user: 'myrtle.survival', en: 'Noted for the guide. 🦦📌', ko: '가이드에 반영함.' }] },
		{ id: 'p5', tone: 'lime', tile: '작은 헬멧을 쓰고 보드에 올라선 꼬마', en: 'Helmet first, Kuba. I mean it. 🪖', ko: '헬멧 먼저야, 쿠바. 진심이야.', likes: 64, time: '2주 전', comments: [{ user: 'kuba_rolls', en: 'I WAS wearing it!! 😤🛹', ko: '쓰고 있었다고!!' }] },
		{ id: 'p6', tone: 'char', tile: '왼팔 아래에 끼워진 보드, 닳은 바퀴', en: 'Left arm, always. Weird? Maybe. 🛹', ko: '항상 왼팔. 이상해? 그럴 수도.', likes: 33, time: '2주 전' },
		{ id: 'p7', tone: 'pink', tile: '보데가 계산대 위에서 졸고 있는 고양이', en: 'Pasha has the real job. Customer service. 🐈', ko: '진짜 일은 파샤가 해. 고객 응대.', likes: 102, time: '3주 전' },
		{ id: 'p8', tone: 'burgundy', tile: '고가 철로 틈으로 줄무늬처럼 떨어지는 햇빛', en: 'Free light. Again. ☀️', ko: '공짜 빛. 오늘도.', likes: 47, time: '3주 전' },
		{ id: 'p9', tone: 'char', tile: '형의 보드 위에 올라탄 두 살 아기', en: 'Antek. Stop. Antek. ANTEK. 😩', ko: '안테크. 그만. 안테크. 안테크!', likes: 128, time: '한 달 전', comments: [{ user: 'antek.nowak', text: '👶🛹🛹🛹 (엄마가 대신 올림 🥹)' }] },
	],
};

const survival = {
	id: 'myrtle.survival',
	name: '머틀 생존법 (비공식)',
	nav: '머틀 하이스쿨 생존법',
	avatar: { kind: 'emoji', glyph: '🦦', tone: 'burgundy' },
	stats: { followers: '1,204', following: '0' },
	bio: ['머틀 애비뉴 고등학교 비공식 생존 가이드 🦦', '운영자는 비밀. 제보는 DM.'],
	highlights: [
		{ label: '전체', glyph: '🦦', filter: 'all' },
		...ZONES.map((z) => ({ label: z.tab, glyph: ZONE_GLYPHS[z.id], filter: z.id })),
	],
	posts: [
		{
			id: 'facts',
			tone: 'burgundy',
			tile: '📌 머틀 기본 정보',
			title: 'MYRTLE AVENUE HIGH SCHOOL',
			body: '신입생이면 이것부터 봐 📌 아침은 정문 보안검색부터 시작, 마지막 종은 2시 반쯤.',
			list: SCHOOL_FACTS.map((f) => `${f.label}: ${f.value}`),
			likes: 311,
			time: '고정됨',
		},
		...ZONES.flatMap((z) => [
			...z.spots.map((s, i) => ({
				id: `${z.id}-${i}`,
				group: z.id,
				tone: ZONE_TONES[z.id],
				tile: s.name,
				title: `${z.tab} · ${s.name}`,
				tag: s.tag,
				body: s.text,
				hint: s.hint,
				special: s.special,
				likes: 40 + ((i * 37 + z.id.length * 13) % 160),
				time: z.tab,
				comments: [{ user: 'florian_nowak', en: s.note.en, ko: s.note.ko }],
			})),
			...(z.ladder
				? [{ id: `${z.id}-ladder`, group: z.id, tone: 'pink', tile: z.ladder.title, title: z.ladder.title, list: z.ladder.steps.map((step, n) => `${n + 1}단계: ${step}`), body: '벌은 한 방에 안 옴. 대기석 앉을 때마다 한 칸씩 올라감 ⚠️', likes: 207, time: z.tab, comments: [{ user: 'florian_nowak', en: 'Been to step three. Twice. ✌️', ko: '3단계까지 가 봤어. 두 번.' }] }]
				: []),
		]),
	],
};

const moves = {
	id: 'myrtle.moves',
	name: 'Myrtle Moves',
	nav: '퀸스 스케이팅',
	avatar: { kind: 'text', text: 'TP', tone: 'lime' },
	stats: { followers: '4,880', following: '612' },
	bio: ['Every spot, every crew, every bail. (모든 스팟, 모든 크루, 모든 넘어짐.)', '운영: 테오(마테오 페냐). 잼과 새 벽 소식은 DM으로.'],
	highlights: [
		{ label: '전체', glyph: '📹', filter: 'all' },
		{ label: '학교', glyph: '🏫', filter: 'school' },
		{ label: '동네', glyph: '🚇', filter: 'street' },
		{ label: '집', glyph: '🏠', filter: 'home' },
	],
	posts: MOVES_POSTS.map((p) => ({
		id: p.id,
		group: p.spot,
		tone: p.tone,
		tile: p.scene,
		video: p.media === 'video',
		en: p.caption.en,
		ko: p.caption.ko,
		likes: p.likes,
		time: p.time,
		comments: p.comments.map((c) => ({ user: c.user, en: c.en, ko: c.ko })),
	})),
};

const xmarks = {
	id: 'x_marks_queens',
	name: 'X',
	nav: '블랙북',
	avatar: { kind: 'x', tone: 'char' },
	stats: { followers: '3', following: '1' },
	bio: ['🔒 부계정. 블랙북 정리용.', '올라오는 건 마커뿐. 스프레이 냄새는 아래층으로 안 내려간다.'],
	highlights: [],
	posts: [
		{
			id: 'floors',
			tone: 'char',
			tile: 'ISKRA 건물 단면',
			title: 'ISKRA 건물 단면',
			list: FLOORS.map((f) => `${f.level} ${f.name}: ${f.text}`),
			en: 'Every squeaky step. Memorized.',
			ko: '삐걱거리는 계단은 전부 외웠어.',
			likes: 2,
			time: '2주 전',
		},
		...ATTIC_ITEMS.map((it, i) => ({
			id: it.id,
			tone: it.locked ? 'pink' : ['lime', 'char', 'burgundy', 'char', 'lime'][i % 5],
			tile: it.locked ? `🔒 ${it.name}` : it.name,
			title: it.name,
			sub: it.sub,
			body: it.special === 'boombox' ? '아빠가 젊을 때 쓰던 물건이다. 스티커가 덕지덕지 붙어 있고 안테나는 휘었고, 휴대폰을 잇는 블루투스 어댑터가 꽂혀 있다.' : it.text,
			en: it.note?.en,
			ko: it.note?.ko,
			special: it.special,
			locked: it.locked,
			likes: 1 + (i % 3),
			time: '다락',
		})),
		...BACK_PAGE.map((p) => ({
			id: p.id,
			tone: p.tone,
			tile: p.scene,
			title: '블랙북 뒷장',
			body: p.caption,
			hiddenUntil: 'bucket',
			likes: 1,
			time: '뒷장',
		})),
	],
};

const iskra = {
	id: 'iskra.kitchen.ridgewood',
	name: 'ISKRA Polish Kitchen',
	nav: '노바크 가족',
	avatar: { kind: 'emoji', glyph: '🥟', tone: 'burgundy' },
	stats: { followers: '2,318', following: '37' },
	bio: ['폴란드 가정식 · 리지우드, 퀸스', '주방은 토마시, 홀은 아그니에슈카. 주말 홀에는 첫째가 섭니다.'],
	highlights: [],
	posts: [
		{ id: 'dad', tone: 'paper', tile: `👨‍🍳 ${family.tomasz.who}`, title: `${family.tomasz.who}, ${family.tomasz.role}`, body: family.tomasz.text, comments: [{ user: 'florian_nowak', en: family.tomasz.note.en, ko: family.tomasz.note.ko }], likes: 156, time: '1주 전' },
		{ id: 'mom', tone: 'pink', tile: `🧾 ${family.agnieszka.who}`, title: `${family.agnieszka.who}, ${family.agnieszka.role}`, body: family.agnieszka.text, likes: 171, time: '1주 전' },
		{ id: 'parade', tone: 'lime', tile: '🛹 아침 퍼레이드', title: '아침 퍼레이드', body: '학교에 가기 전, 첫째가 동생들을 차례로 내려 주고 간다. 동네 사람들은 이 행렬을 공연처럼 구경한다.', list: ROUTE.map((r) => `${r.place}: ${r.who}`), likes: 412, time: '2주 전', comments: [{ user: 'zofia.nowak', en: 'I am NOT in this. 🙅‍♀️', ko: '난 여기 없어.' }] },
		{ id: 'pierogi', tone: 'burgundy', tile: '🥟 오늘의 피에로기', title: '오늘의 피에로기', body: '감자와 치즈, 양배추와 버섯. 오후 5시부터 홀에서. 🥟❤️', likes: 238, time: '3주 전', comments: [{ user: 'florian_nowak', en: 'Saving two. For staff. 🥟😏', ko: '두 개 빼 둠. 직원용.' }] },
	],
};

function sibling(id, handle, emoji, tone, bio2, extra) {
	const m = family[id];
	return {
		id: handle,
		name: m.who.replace(/\s*\(\d+\)/, ''),
		nav: m.who,
		avatar: { kind: 'emoji', glyph: emoji, tone },
		stats: { followers: extra.followers, following: extra.following },
		bio: [`${m.role} ${emoji}`, bio2],
		highlights: [],
		posts: [
			{ id: 'about', tone, tile: `${emoji} 소개`, title: m.who, body: m.text, likes: extra.likes, time: '고정됨' },
			...extra.posts,
		],
	};
}

const zofia = sibling('zofia', 'zofia.nowak', '📱', 'pink', '오빠 핸드폰 감시 담당', {
	followers: '208',
	following: '311',
	likes: 54,
	posts: [{ id: 'route', tone: 'char', tile: '혼자 다른 길로 가는 등굣길', en: 'Not walking with the parade. Never. 💅', ko: '퍼레이드랑은 같이 안 걸어. 절대.', likes: 33, time: '3일 전', comments: [{ user: 'florian_nowak', en: 'Your loss. 😏', ko: '너만 손해지.' }] }],
});

const kuba = sibling('kuba', 'kuba_rolls', '🛹', 'lime', '신발 안 신는 담당. 헬멧은 형이 씌움', {
	followers: '41',
	following: '96',
	likes: 22,
	posts: [{ id: 'helmet', tone: 'burgundy', tile: '헬멧 쓰고 첫 번째 보드 연습', en: 'Helmet ON!! Flo checked twice. 🪖✅', ko: '헬멧 썼음. 형이 두 번 확인함.', likes: 19, time: '1주 전', comments: [{ user: 'florian_nowak', en: 'Chin strap. ☝️', ko: '턱끈.' }] }],
});

const maja = sibling('maja', 'maja.nowak', '🛝', 'lime', '정글짐 담당 (엄마 폰으로 올림)', {
	followers: '17',
	following: '4',
	likes: 31,
	posts: [{ id: 'gym', tone: 'pink', tile: '정글짐 꼭대기에서 손 흔드는 꼬마', en: 'TOP OF THE JUNGLE GYM!! 🛝🌈✨', ko: '정글짐 꼭대기!!', likes: 26, time: '4일 전', comments: [{ user: 'florian_nowak', en: 'Get down. Slowly. 😰', ko: '내려와. 천천히.' }] }],
});

const antek = sibling('antek', 'antek.nowak', '🍼', 'burgundy', '기저귀 담당. 이건 진짜 사절. (엄마가 관리함)', {
	followers: '12',
	following: '2',
	likes: 48,
	posts: [{ id: 'board', tone: 'char', tile: '형 보드 위에 또 올라탄 아기', en: 'He climbed on again. 👶🛹', ko: '또 올라갔어요.', likes: 40, time: '2일 전', comments: [{ user: 'florian_nowak', en: 'Antek. Off the board. 🙅', ko: '안테크. 보드에서 내려와.' }] }],
});

export const ACCOUNTS = [florian, survival, moves, xmarks, iskra, zofia, kuba, maja, antek];

// 플로리안 팔로잉 목록에 보이는 순서와 한 줄 설명
export const FOLLOWING = [
	{ id: 'myrtle.moves', note: '테오. 동네 스케이트 영상' },
	{ id: 'myrtle.survival', note: '익명. 머틀 생존 가이드' },
	{ id: 'iskra.kitchen.ridgewood', note: '우리 집 식당' },
	{ id: 'zofia.nowak', note: '여동생, 14' },
	{ id: 'kuba_rolls', note: '남동생, 11' },
	{ id: 'maja.nowak', note: '여동생, 7 (엄마 폰)' },
	{ id: 'antek.nowak', note: '막내, 2 (엄마가 관리)' },
	{ id: 'x_marks_queens', note: '부계정' },
];

// 사이드바 목차 해시와 계정 연결
export const HASH_ROUTES = {
	top: 'florian_nowak',
	survival: 'myrtle.survival',
	queens: 'myrtle.moves',
	blackbook: 'x_marks_queens',
	family: 'iskra.kitchen.ridgewood',
};

export const STORY = [
	{ name: '조피아', age: 14, role: '오빠 핸드폰 감시 담당', emoji: '📱', tone: 'pink', stickers: ['👀 다 봤어', '📵 오빠 폰 압수'], account: 'zofia.nowak' },
	{ name: '쿠바', age: 11, role: '신발 안 신는 담당', emoji: '👟', tone: 'lime', stickers: ['🧦 신발 어디?', '🪖 헬멧 먼저'], account: 'kuba_rolls' },
	{ name: '마야', age: 7, role: '정글짐 담당', emoji: '🛝', tone: 'burgundy', stickers: ['🏆 정글짐 정복', '🍪 과자 하나 = 비밀 하나'], account: 'maja.nowak' },
	{ name: '안테크', age: 2, role: '기저귀 담당. 이건 진짜 사절.', emoji: '🍼', tone: 'char', stickers: ['🙅 사절', '🛹 형 보드 내 꺼'], account: 'antek.nowak' },
];

export const PROFILE_INFO = [
	{ k: '이름', v: 'Florian Nowak, 플로리안 노바크. 다들 Flo라고 부른다.' },
	{ k: '나이', v: '만 17세, 머틀 애비뉴 고등학교 11학년' },
	{ k: '배경', v: '폴란드계 미국인 2세. 집에서는 부모님과 폴란드어와 영어를 섞어 쓴다.' },
	{ k: '사는 곳', v: '뉴욕 퀸스, 리지우드. 가족이 하는 폴란드 식당 ISKRA 건물 2층' },
	{ k: '가족', v: '엄마, 아빠, 동생 넷. 다섯 남매 중 맏이' },
	{ k: '특기', v: '스케이트보드, 파쿠르, 아무 데나 올라가기' },
	{ k: '성적', v: '체육이랑 미술만 잘함. 나머지는 노코멘트' },
	{ k: '단골 장소', v: '교장실 앞 대기석. 이번 학기 네 번째' },
];

export const PROFILE_LOOKS = [
	{ k: '키', v: '178cm. 사물함 맨 위 칸에 손이 닿는다. 아직도 크는 중' },
	{ k: '머리', v: '숱 많은 검은 곱슬. 앞머리가 한쪽 눈을 덮는다.' },
	{ k: '눈', v: '적갈색. 말하기 전에 옆으로 먼저 흘겨본다.' },
	{ k: '차림', v: '후드집업, 바람막이, 턱에 걸친 검은 마스크. 보드는 늘 왼팔에' },
];

export const LIKES = ['엄마의 피에로기', '지하철 맨 앞 칸', '비 그친 직후의 아스팔트', '2000년대 팝펑크'];
export const DISLIKES = ['숙제 검사', '가만히 앉아있기', '동생 기저귀 갈기'];

export const DMS = [
	{ from: 'myrtle.moves', time: '방금', text: 'Flaco 너 또 놀려놓고 상대 표정 보면서 웃었지. 그러다 진짜 맞는다' },
	{ from: 'jaylen.otters', time: '2시간 전', text: '라미레즈 쌤이 복도에서 보드 타지 말랬더니 "Yes ma\'am, not in the hallway(네, 복도에선 안 탈게요)" 하고 바로 계단 난간 탄 거 반 전체가 봤다 lol' },
];
