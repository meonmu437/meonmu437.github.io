// 머틀 애비뉴 고등학교 생존법: 층(구역)별 장소와 플로의 한마디.
// note는 { en, ko } 형태의 언어 병기 대사다.

export const SCHOOL_FACTS = [
	{ label: '약칭', value: 'MAHS, 학생들은 그냥 머틀' },
	{ label: '마스코트', value: '수달(오터스)' },
	{ label: '교훈', value: 'Rise Above' },
	{ label: '건물', value: '1930년대 붉은 벽돌 4층' },
];

export const ZONES = [
	{
		id: 'ground',
		tab: '1층',
		title: '1층, 첫 번째 관문',
		intro: '정문 안쪽에서 아침이 시작된다. 보안검색, 지각증, 그리고 긴 나무 벤치까지 이 층에서 다 해결된다.',
		spots: [
			{
				name: '보안검색대',
				text: '아침마다 가방 검사 줄 서는 곳. 지각증도 여기서 끊어 줌. 데이비스 경관 덩치에 쫄지 마셈. 말은 없는데 지각생이랑 옥상 간 애들은 귀신같이 잡음 👮',
				note: { en: 'Donut in hand. Same late pass, shorter lecture. Science. 🍩', ko: '손에 도넛. 지각증은 똑같이 끊는데 잔소리는 짧아져. 과학이야.' },
				tag: '도넛 효과',
			},
			{
				name: '교장실과 대기석',
				text: '1층 복도 끝 긴 나무 벤치 = 대기석. 호출되면 여기 줄줄이 앉아서 차례 기다림. 등받이에 선배들 이니셜 수십 년치 있음 🪑',
				note: { en: 'I can tell you who’s next. And what they get. 😏', ko: '다음 차례가 누군지, 뭘 받을지까지 맞힐 수 있어.' },
				tag: '단골석',
			},
			{
				name: '상담실',
				text: '대기석 맞은편. 김쌤이 지나가면서 사탕 하나씩 쥐여 줌 🍬 대기석의 유일한 복지.',
				note: { en: 'Candy first. Questions later. Smart lady. 🍬', ko: '사탕이 먼저, 질문은 나중에. 똑똑한 분이야.' },
				tag: '',
			},
		],
		ladder: {
			title: '그린버그 교장의 벌 단계',
			steps: ['경고', '방과후 남기', '교내 봉사', '학부모 호출'],
		},
	},
	{
		id: 'basement',
		tab: '지하·뒤편',
		title: '지하와 학교 뒤편, 시끄러운 쪽',
		intro: '지하에는 카페테리아가, 건물 뒤편에는 체육관과 철망 두른 운동장, 교직원 주차장이 있다. 점심과 방과 후에 학교에서 가장 시끄러운 곳이다.',
		spots: [
			{
				name: '카페테리아',
				text: '11학년은 4교시 끝나고 먹음. 제일 붐비는 타임. 자리 자유라더니 무리별로 테이블 정해져 있음 (배치도 참고) 🍟 도로시 아주머니한테 인사 잘하면 감튀 한 국자 더. 금요일 피자 날은 줄이 계단까지 감. 식판 던지거나 테이블 올라가면 감시원 호루라기 바로 날아옴 📣',
				special: 'cafeteria',
				note: { en: 'Be nice to Ms. Dorothy. Extra fries. That’s the whole system. 🍟', ko: '도로시 아주머니한테 잘해. 감자튀김이 늘어. 시스템은 그게 전부야.' },
				tag: '비상구 옆 테이블',
			},
			{
				name: '체육관',
				text: '학교 뒤편 농구 코트 겸 행사장. 벽에 수달 벽화 있는데 수달인지 물범인지 아직도 논쟁 중 🦦❓',
				note: { en: 'That wall? Not vandalism. Public service. It was ugly before. 🎨', ko: '저 벽? 낙서 아니야. 공공 서비스지. 원래 못생겼었잖아.' },
				tag: '덧칠한 벽',
				hint: '제보: 작년에 누가 벌로 이 벽 새로 칠했다던데, 구석 어딘가에 작은 X 있음 👀',
			},
			{
				name: '운동장과 핸드볼 벽',
				text: '철망 두른 아스팔트 마당. 농구 골대 두 개에 핸드볼 벽. 점심이랑 방과 후엔 공 소리 안 끊김 🏀 브룩스 코치 호루라기 한 번이면 운동장 전체 정지.',
				note: { en: 'One whistle from Coach Brooks and the whole yard freezes. Even me. 😶', ko: '브룩스 코치 호루라기 한 번이면 운동장 전체가 멈춰. 나도.' },
				tag: '호루라기',
			},
			{
				name: '교직원 주차장',
				text: '쌤들 차 빠지면 방과 후 스케이트 코스 됨 🛹 차 한 대라도 남아 있으면 피할 것. 긁으면 그날로 보드 압수. 해 질 녘 철망 그림자는 사진 맛집 📸',
				note: { en: 'One car left? We wait. Scratch it and the board’s gone. 🚗', ko: '차 한 대라도 남았으면 기다려. 긁으면 보드는 끝이야.' },
				tag: '방과 후 코스',
			},
		],
	},
	{
		id: 'classrooms',
		tab: '2~3층',
		title: '2~3층, 수업과 복도',
		intro: '일반 교실과 사물함 복도가 이어지는 층. 쉬는 시간이 짧아서 소문은 전부 복도에서 퍼진다.',
		spots: [
			{
				name: '312호, 11학년 홈룸',
				text: '11학년 홈룸, 담임은 라미레즈쌤(영어). 말 빠르고 지각생 이름은 출석부보다 먼저 외움. 창밖이 고가 철로라 열차 지나갈 때마다 수업 몇 초씩 끊김 🚆',
				note: { en: 'Back row, by the window. Every train is a free pause button. 🚆', ko: '맨 뒷줄 창가. 열차 한 대 지날 때마다 공짜 일시정지야.' },
				tag: '창가 맨 뒷줄',
			},
			{
				name: '사물함 복도',
				text: '초록 사물함 빽빽한 좁은 복도. 종 치면 수백 명 한꺼번에 쏟아짐. 소문도 여기서 다 퍼짐 🗣️ 찌그러진 문이 많아서 반은 한 번 차야 열림.',
				note: { en: 'Knee bump, then it opens. Don’t ask. 🦵', ko: '무릎으로 툭 치면 열려. 묻지 마.' },
				tag: '247번',
			},
			{
				name: '계단 난간',
				text: '오래돼서 반질반질한 철 난간. 타는 거 교칙 위반이고 층계참마다 감시원 서 있음 🚫',
				note: { en: '“No skateboarding in the hallway.” Got it. Says nothing about the stairs, though. 🤷', ko: '“복도에서 스케이트 금지.” 알겠어. 계단 얘긴 없던데.' },
				tag: '교칙 위반',
			},
		],
	},
	{
		id: 'top',
		tab: '4층',
		title: '4층, 위쪽 사람들',
		intro: '과학실, 미술실, 음악실이 모여 있고 계단 끝에는 경보가 달린 옥상문이 있다. 플로가 가장 오래 머무르고 싶어 하는 층이다.',
		spots: [
			{
				name: '미술실',
				text: '큰 창으로 고가 철로랑 동네 옥상 다 보임. 물감 냄새 주의 🎨 오코너쌤은 앞치마에 덥수룩 수염, 점심에도 문 열어 줌.',
				note: { en: 'Open at lunch. Best seat in the building. 🖍️', ko: '점심시간에도 열려 있어. 건물에서 제일 좋은 자리야.' },
				tag: '',
			},
			{
				name: '과학실',
				text: '화학실엔 분젠 버너, 비상 샤워기, 소화기. 파텔쌤 안전 규칙 칼같음. 고글 없으면 실험대 접근 금지 🥽 생물실 창가엔 이름 아무도 모르는 거북이 삼 🐢',
				note: { en: 'Hate chem theory. Love lab days. Sitting still is the problem. 🧪', ko: '화학 이론은 싫고 실험 날은 좋아. 문제는 가만히 앉아 있는 거야.' },
				tag: '실험 날',
			},
			{
				name: '옥상문',
				text: '4층 계단 끝 철문. 출입 금지 표지에 경보기, 바로 옆엔 교훈 Rise Above 🙃 경보기 가끔 고장 난다는 소문 있는데 걸리면 바로 대기석행.',
				note: { en: 'Rise Above. Right next to NO ENTRY. Make it make sense. 🙃', ko: 'Rise Above. 바로 옆이 출입 금지야. 말이 되냐고.' },
				tag: '출입 금지',
			},
		],
	},
	{
		id: 'street',
		tab: '학교 앞',
		title: '학교 앞길, 등하교 풍경',
		intro: '정문을 나서면 보데가와 고가 철로 아래 그늘길, 지하철 계단이 이어진다. 등교와 하교 때는 학생들로 꽉 찬다.',
		spots: [
			{
				name: '보데가',
				text: '정문 맞은편 작은 가게. 하산 아저씨가 외상 공책 써 주고 시험 기간엔 슬쩍 깎아 줌 🧾 계산대 위 고양이 파샤 쓰다듬느라 아침 줄 길어짐 🐈 아침엔 베이컨 에그 치즈, 오후엔 칩이랑 아이스티.',
				note: { en: 'Pasha first. Breakfast second. Late pass third. 🐈', ko: '파샤가 먼저, 아침이 두 번째, 지각증은 세 번째.' },
				tag: '외상 공책',
			},
			{
				name: '고가 철로 아래',
				text: '머틀 애비뉴 따라 이어지는 그늘길. 열차 지나가면 머리 위가 울리고, 철골 사이로 햇빛이 줄무늬로 떨어짐 ☀️ 기둥마다 포스터랑 낙서, 작은 X도 몇 개 있음.',
				note: { en: 'Best light in Queens. Free. No ticket. ☀️', ko: '퀸스에서 제일 좋은 빛. 공짜에 표도 필요 없어.' },
				tag: '',
			},
			{
				name: 'M 열차 역',
				text: '철계단 길고 가파름. 학생 교통카드 찍고 탐. 아침 열차 놓치면 그날 지각 확정 ⏰',
				note: { en: 'Front car, always. Best view of what’s coming. 🚇', ko: '맨 앞 칸, 항상. 다가오는 게 제일 잘 보이거든.' },
				tag: '맨 앞 칸',
			},
		],
	},
];
