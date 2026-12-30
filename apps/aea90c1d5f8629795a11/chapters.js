// 챕터 데이터.
// - part: 목차에서 묶이는 부(部) 번호 (부 제목은 index.html의 PARTS)
// - file: 원고 파일 경로 (없으면 '아직 원고가 들어오지 않았어요')
// - body: 불러온 본문이 채워지는 자리. 빈 줄로 문단을 나누고, 한 줄에 '* * *'만 쓰면 닻 장식 장면 전환이 된다.
// - en: 영문 제목 (목차와 챕터 머리에 한글 제목과 함께 병기)
// - extra: true면 번호 대신 '외전'으로 표시한다.
// - 4부(그 후의 이야기)는 부정기 간행물 《The Northwin Domestic Gazette》: 장 번호 대신 목록 순서대로 창간호, 제1호, 제2호…로 표시한다.
//   원고 파일 맨 윗줄은 '창간호　제목' 또는 '제1호　제목'처럼 쓰면 뷰어가 건너뛴다.
// - special: true면 간행물 부에서 번호(제N호)를 쓰지 않고 '특별호'로 표시한다. 호수 세기에서도 빠지므로 어디에 두어도 다른 호 번호가 밀리지 않는다.
// - epilogue: true면 번호 대신 '에필로그'로 표시한다(장 수·호수로 세지 않는다). 본편 에필로그는 3부 맨 끝.
//   원고 파일 맨 윗줄 '에필로그　제목'은 뷰어가 건너뛴다.
//   목록 순서 번호를 하나 차지하므로 그 뒤 장들의 번호가 하나씩 밀린다(4부 창간호 = 30번 → text/erich/30.txt).
// 원고는 장마다 한 파일이고, 이야기의 주인(구역)마다 폴더를 나눈다: text/erich/ (에리히·엘리자베스), text/isir/ (이시르·다프네), text/karl/ (카를·리디아).
//   부가 속한 구역은 index.html의 PARTS에서 zone: 'isir'처럼 정한다(없으면 erich).
//   파일 이름 text/<구역>/NN.txt 의 NN은 '그 구역 안에서의' 순서(두 자리)다. 예: text/erich/01.txt. 다른 구역에 장이 늘어도 번호가 밀리지 않는다.
//   화면에 나오는 장 번호('Chapter 1')와 '1부·2부'도 구역마다 1부터 새로 센다(외전·에필로그·특별호와 간행물 호수는 세지 않는다). 주소(#/N)만 전체 목록 순서다.
// 파일 맨 윗줄 '제N장　제목'(부의 첫 장이면 그 위의 '제N부　부 제목' 줄까지)은 사람이 보기 위한 머리말이라 뷰어가 건너뛴다.
// 원고 안 표기(태그) 전체 안내와 예시: dev/TAGS.md
// 원고 안 표기: 영어 대사 다음 줄 <sub>번역</sub>, <letter>…</letter> 편지, <telegram>…</telegram> 전보.
// <ticket>…</ticket> 승선표·차표: 'From: Dover · Admiralty Pier', 'Passenger: NORTHWIN | REEVES'처럼 한 줄에 한 항목('|'로 나누면 사람마다 한 장). <ticket flutter>는 마지막 표가 팔랑인다.
// <pen>…</pen> 만년필 글씨(서명 등): 화면에 들어오면 왼쪽부터 써진다. <pen heavy> 굵게 눌러 쓴, <pen fine> 가늘고 고른, line을 붙이면 서명란 줄.
// <morse>F. O. V. E.</morse> 모스 부호: 글자마다 위에 점(짧게)·줄(길게)이 박자대로 찍힌다. <morse slow> 아주 천천히, <morse falter> 첫 글자에서 머뭇거린 뒤 막힘없이.
// <memo>…</memo> 리디아의 수첩: 수첩 한 장에 연필 글씨로. 한글 줄은 한글 손글씨, 영문 줄은 필기체. <sub>번역</sub>은 바로 위 줄 아래, ~~지운 글자~~는 연필로 그은 줄, 빈 줄은 한 칸 띄움. <memo torn> 뜯어낸 한 장(영수증·쪽지).
// <sketch>해파리</sketch> 리디아의 스케치: 본문 사이에 그림만 한 장. 이름은 sketch/ 폴더의 파일 이름(확장자 제외). 새 그림은 이미지/스케치 폴더에 넣고 python3 dev/sketch-sync.py 를 한 번 돌린다.
// <engraved>…</engraved> 금속에 새긴 글씨(로켓·반지 안쪽): 판 없이 글자만, 금속에 파낸 듯한 금빛 글씨. 줄마다 한 줄, <sub>번역</sub>은 아래에 작게.
// <settlement>…</settlement> 혼인 합의서(증서 전문): 영문 문단 + <sub>번역</sub>을 빈 줄로 잇는다. 첫 문단=표제, 둘째=당사자 이름줄, 'ARTICLE I — …'=조, '§ 1. …'=항, 'In Witness Whereof…' 뒤 '이름 · 직함'=서명란, 'Witnesses to Execution' 뒤=증인.
// <brochure …>…</brochure> 집 안내서(XML 형식): 본문에는 우편 봉투, 누르면 잡지처럼 넘겨 보는 안내서(표지·차례·방별 쪽·광고, 넓은 화면은 두 쪽 펼침). 엘리자베스의 <mark>·<annotation> 흔적과 접힌 귀퉁이. 자세한 구조는 dev/TAGS.md.
// <note>…</note> 에리히의 수첩: 머리(제목 — 주인 / <sub> / 날짜 줄), 'Ⅰ. 이름　기간'으로 시작하는 절과 '　'로 들여쓴 할 일, '추기　…' 사적인 메모.
// 부의 마지막 장 파일 끝에 '제N부 끝'을 쓰면 Finis 장식이 붙는다.
// file을 적지 않아도 text/<구역>/NN.txt 파일이 생기면 뷰어가 알아서 그 장을 연다. (적어 두면 확인 없이 바로 열린다. 적을 때는 'text/erich/Epilogue.txt'처럼 전체 경로)

var CHAPTERS = [
	{ part: 1, file: 'text/erich/01.txt', title: '3층의 불청객', en: 'The Intruder on the Third Floor', body: '' },
	{ part: 1, file: 'text/erich/02.txt', title: '종이 위의 정체', en: 'An Identity on Paper', body: '' },
	{ part: 1, file: 'text/erich/03.txt', title: '외투 안의 거리', en: 'The Distance Within a Coat', body: '' },
	{ part: 1, file: 'text/erich/04.txt', title: '리본 한 줄과 소네트 한 편', en: 'A Ribbon and a Sonnet', body: '' },
	{ part: 1, file: 'text/erich/05.txt', title: '장미 정원의 암호', en: 'A Cipher in the Rose Garden', body: '' },
	{ part: 1, file: 'text/erich/06.txt', title: '박람회에서 길을 잃는 법', en: 'How to Get Lost at the Exhibition', body: '' },
	{ part: 1, file: 'text/erich/07.txt', title: '작은 배에 닥친 풍랑', en: 'A Squall upon a Small Boat', body: '' },
	{ part: 1, file: 'text/erich/08.txt', title: '돌다리 너머의 사정', en: 'Beyond the Stone Bridge', body: '' },
	{ part: 1, file: 'text/erich/09.txt', title: '두 박자 늦은 왈츠', en: 'A Waltz Two Beats Behind', body: '' },
	{ part: 1, file: 'text/erich/10.txt', title: '이름 없는 색의 바다', en: 'A Sea of Nameless Colour', body: '' },
	{ part: 1, file: 'text/erich/11.txt', title: '그린 파크의 겨울', en: 'Winter in Green Park', body: '' },
	{ part: 1, file: 'text/erich/12.txt', title: '토피 푸딩과 크리스마스', en: 'Toffee Pudding and Christmas', body: '' },
	{ part: 1, file: 'text/erich/13.txt', title: '느릅나무도 사랑을 하는가', en: 'Do Elms Fall in Love?', body: '' },

	{ part: 2, title: '사우스요크셔로 가는 기차', en: 'The Train to South Yorkshire', body: '' },
	{ part: 2, title: '꽃을 단 함장과 이백스물아홉 날', en: 'A Captain with a Flower, and Two Hundred and Twenty-Nine Days', body: '' },
	{ part: 2, title: '장녀가 먼저라는 관습', en: 'The Custom of the Eldest First', body: '' },
	{ part: 2, title: '두 신사와 한 권의 수첩', en: 'Two Gentlemen and a Notebook', body: '' },
	{ part: 2, title: '자작나무 아래의 청혼', en: 'A Proposal Beneath the Birch', body: '' },
	{ part: 2, title: '자르댕(Jardin)에 머문 오월의 인장', en: 'The Seal of May at Jardin', body: '' },
	{ part: 2, title: '생애 최초의 휴가 신청서', en: 'The First Leave Request of a Lifetime', body: '' },

	{ part: 3, title: '7번 객실과 8번 객실', en: 'Compartments Seven and Eight', body: '' },
	{ part: 3, title: '노스윈 가의 장미 정원', en: 'The Rose Garden of the Northwins', body: '' },
	{ part: 3, title: '낭만주의자의 집안 내력', en: 'A Lineage of Romantics', body: '' },
	{ part: 3, title: '북해에서 작성한 혼인 합의서', en: 'A Marriage Settlement Drawn Up on the North Sea', body: '' },
	{ part: 3, title: '마게이트 레인 7번지', en: 'No. 7 Margate Lane', body: '' },
	{ part: 3, title: '서약에서 지워진 한 단어', en: 'The Word Struck from the Vows', body: '' },
	{ part: 3, title: '리브스 양이라 불릴 날들', en: 'The Remaining Days of Miss Reeves', body: '' },
	{ part: 3, title: '여덟 번째 달의 스물셋째 날', en: 'The Twenty-Third Day of the Eighth Month', body: '' },
	{ part: 3, epilogue: true, file: 'text/erich/Epilogue.txt', title: '그 이튿날도', en: 'And the Day After', body: '' },

	{ part: 4, title: '스텔라호를 타고', en: 'Aboard the Stella', body: '' },
	{ part: 4, title: '저지 섬에서 보낸 여름의 끝', en: 'Summer\'s End on Jersey', body: '' },
	{ part: 4, title: '오전 일곱 시의 함장들', en: 'The Captains at Seven O\'Clock', body: '' },
	{ part: 4, extra: true, title: '노스윈 함장의 체중에 관한 고찰', en: 'A Treatise on Captain Northwin\'s Weight', body: '' },
	{ part: 4, special: true, title: '성탄절에 생긴 일', en: 'What Happened at Christmas', body: '' },

	// 카를 · 리디아의 책: 원고는 text/karl/NN.txt (NN은 이 책 안에서의 순서, 01~32)
	{ part: 5, title: '방파제 끝의 대단히 불친절한 신사', en: 'A Most Uncivil Gentleman at the End of the Breakwater', body: '' },
	{ part: 5, title: '장교에게 시집가는 방법', en: 'How to Marry an Officer', body: '' },
	{ part: 5, title: '뜻하지 않은 심부름꾼', en: 'An Errand Boy by Accident', body: '' },
	{ part: 5, title: '해군 규정집의 새로운 용도', en: 'A New Use for the Naval Regulations', body: '' },
	{ part: 5, title: '두 켤레의 장갑과 한 사람의 신랑', en: 'Two Pairs of Gloves and One Bridegroom', body: '' },
	{ part: 5, title: '노스윈 가의 낭만주의에 관하여', en: 'On the Romantic Disposition of the Northwins', body: '' },
	{ part: 5, title: '프리지아 한 송이의 행방', en: 'The Whereabouts of a Single Freesia', body: '' },
	{ part: 5, title: '자기야, 라는 호칭의 군사적 효용', en: 'On the Military Advantages of Calling a Man “Darling”', body: '' },
	{ part: 6, title: '구두 굽이 만들어 낸 평등', en: 'Equality by Way of a Pair of Heels', body: '' },
	{ part: 6, title: '말미잘은 바람꽃이라는 뜻입니다', en: '“Anemone” Means “Windflower”', body: '' },
	{ part: 6, title: '세 번째 왈츠', en: 'The Third Waltz', body: '' },
	{ part: 6, title: '형의 동생이라는 지위', en: 'The Distinction of Being the Captain’s Younger Brother', body: '' },
	{ part: 6, title: '육군 대위와 과일 타르트', en: 'An Army Captain and a Fruit Tart', body: '' },
	{ part: 6, title: '호수에 해군 장교가 필요한 이유', en: 'Why a Lake Requires a Naval Officer', body: '' },
	{ part: 6, title: '일요일의 올바르지 못한 예배 자세', en: 'An Improper Posture for Sunday Worship', body: '' },
	{ part: 6, title: '세 번째 로켓의 주인', en: 'The Owner of the Third Locket', body: '' },
	{ part: 6, title: '나는 친구가 아니다', en: 'I Am Not a Friend', body: '' },
	{ part: 6, title: '북해에서는 편지를 부칠 수 있는가', en: 'Can One Post a Letter from the North Sea?', body: '' },
	{ part: 7, title: '보름달물해파리와 두 번째 포성', en: 'Moon Jellyfish and the Second Salute', body: '' },
	{ part: 7, title: '조개 무늬 편지지', en: 'Writing Paper Edged with Seashells', body: '' },
	{ part: 7, title: '신부보다 많이 우는 사람', en: 'The Girl Who Cried More Than the Bride', body: '' },
	{ part: 7, title: '매주 한 통이라는 약속', en: 'The Promise of a Letter a Week', body: '' },
	{ part: 7, title: '벨러미 중위의 대단히 유감스러운 전근', en: 'Lieutenant Bellamy’s Most Regrettable Transfer', body: '' },
	{ part: 7, title: '해양생물 백과사전의 은밀한 쓰임새', en: 'The Secret Uses of an Encyclopaedia of Marine Life', body: '' },
	{ part: 7, title: '물범 월터의 연애 사정', en: 'The Love Affairs of Walter the Seal', body: '' },
	{ part: 7, title: '답장이 오지 않는 동안', en: 'While No Reply Came', body: '' },
	{ part: 8, title: '크리스마스이브의 오리 매듭', en: 'How to Tie a Duck on Christmas Eve', body: '' },
	{ part: 8, title: '이번에는 물범 이야기가 아닙니다', en: 'This Time, It Is Not About the Seal', body: '' },
	{ part: 8, title: '창문을 두 번 두드리는 법', en: 'How to Tap Twice on a Window', body: '' },
	{ part: 8, title: '논병아리의 귀소 본능', en: 'The Homing Instinct of the Grebe', body: '' },
	{ part: 8, title: '담보로 맡긴 머플러', en: 'A Scarf Left as Security', body: '' },
	{ part: 8, title: '봄이 오기 전에 중위가 되어야 하는 이유', en: 'Why One Must Make Lieutenant Before Spring', body: '' },

	// 이시르 · 다프네
	{ part: 9, title: '길을 잃은 장녀', en: 'The Eldest Miss Reeves Loses Her Way', body: '' },
	{ part: 9, title: '서쪽 절벽으로 가는 길', en: 'The Path to the Western Cliffs', body: '' },
	{ part: 9, title: '첫 번째 왈츠와 두 번째 신사', en: 'The First Waltz and the Second Gentleman', body: '' },
	{ part: 9, title: '호수에 해군 장교가 필요한 까닭', en: 'Why a Lake Requires a Naval Officer', body: '' },
	{ part: 9, title: '에버레인 저택의 뜻밖의 손님', en: 'An Unexpected Guest at the Everlaines’', body: '' },
	{ part: 9, title: '오전 일곱 시의 블루벨', en: 'Seven in the Morning aboard the Bluebell', body: '' },
	{ part: 9, title: '청색 리본과 불쾌한 폴카', en: 'A Blue Ribbon and a Most Disagreeable Polka', body: '' },
	{ part: 9, title: '들장미 한 송이의 용도', en: 'The Uses of a Wild Rose', body: '' },
	{ part: 10, title: '답장을 쓰는 데 필요한 두 명의 함장', en: 'Why It Takes Two Captains to Write a Reply', body: '' },
	{ part: 10, title: '계류삭과 부재에 관하여', en: 'On Mooring Lines and Absence', body: '' },
	{ part: 10, title: '사십팔 시간의 런던', en: 'Forty-Eight Hours in London', body: '' },
	{ part: 10, title: '쇼팽과 장녀의 의무', en: 'Chopin and the Duties of an Eldest Daughter', body: '' },
	{ part: 10, title: '칠월의 왈츠를 십이월에', en: 'A July Waltz in December', body: '' },
	{ part: 10, title: '편지에 미처 쓰지 못한 것', en: 'What the Letter Left Unsaid', body: '' },
	{ part: 11, title: '세 가지 인사말이 모두 쓸모없어진 사정', en: 'How Three Greetings Were Rendered Quite Useless', body: '' },
	{ part: 11, title: '에버레인 부인의 몇 가지 조건', en: 'A Few Conditions Laid Down by Mrs Everlaine', body: '' },
	{ part: 11, title: '각설탕 두 개와 칠십 일', en: 'Two Lumps of Sugar and Seventy Days', body: '' },
	{ part: 11, title: '쇼팽을 아는 예비 며느리', en: 'A Prospective Daughter-in-Law Who Knows Her Chopin', body: '' },
	{ part: 11, title: '월계수는 도망가지 않는다', en: 'A Laurel Does Not Run', body: '' },
	{ part: 11, title: '계약서에 없는 단 하나의 조항', en: 'The One Clause Missing from the Settlement', body: '' },
	{ part: 12, opus: 1, title: '세 쌍의 녹색 눈', en: 'Three Pairs of Green Eyes', body: '' },
	{ part: 12, special: true, opus: 2, subtitle: 'A Christmas Nocturne', title: '블루벨에 장미 향기가 나는 까닭', en: 'Why the Bluebell Smells of Roses', body: '' },

	// 로이베르 · 에스텔라
	{ part: 13, title: '스카프 하나를 돌려받은 대가', en: 'A Scarf Returned at Some Expense', body: '' },
	{ part: 13, title: '빨간 머리는 취향이 아니라서', en: 'Redheads Are Not to My Taste', body: '' },
	{ part: 13, title: '도망쳐 봤자 바다는 하나다', en: 'There Is Only One Sea', body: '' },
	{ part: 13, title: '함장실의 포로', en: 'The Prisoner in the Captain’s Cabin', body: '' },
	{ part: 14, title: '네 주에 걸친 묵비권과 식사에 관한 항의', en: 'Four Weeks of Silence and a Complaint about the Food', body: '' },
	{ part: 14, title: '참으로 다행스러운 경비 소홀', en: 'A Most Fortunate Lapse in Security', body: '' },
	{ part: 14, title: '판결에 앞서 에스프레소 한 잔', en: 'An Espresso Before the Verdict', body: '' },
	{ part: 14, title: '그 숙녀는 내게 술 한 잔을 빚졌다', en: 'The Lady Owes Me a Drink', body: '' },
	{ part: 15, title: '도도 호 갑판에 옛 애인 출현', en: 'An Old Flame aboard the Dodo', body: '' },
	{ part: 15, title: '주운 사람이 임자', en: 'Finders Keepers', body: '' },
	{ part: 15, title: '선술집 부엌에서 논하는 신사의 예법', en: 'A Question of Etiquette in the Kitchen', body: '' },
	{ part: 15, title: '다급히 이탈리아어를 배워야 할 사정', en: 'An Urgent Lesson in Italian', body: '' },
	{ part: 15, title: '흰 장미와 단추 세 개', en: 'White Roses and Three Buttons', body: '' },
	{ part: 15, title: '열일곱 기니짜리 초대장', en: 'An Invitation Worth Seventeen Guineas', body: '' },
	{ part: 15, title: '처음 십 분은 공짜', en: 'The First Ten Minutes Are Free', body: '' },

	// 윈스터 · 아즈로흐
	{ part: 16, title: '여섯 번째 편지와 배를 타고 온 신부', en: 'The Sixth Letter and a Bride by Sea', body: '' },
	{ part: 16, title: '작은 초상화를 보존하는 올바른 방법', en: 'The Proper Care of a Portrait Miniature', body: '' },
	{ part: 16, title: '동백꽃의 뜻', en: 'What the Camellia Means', body: '' },
	{ part: 16, title: '후작의 연적은 노스윈 부인', en: 'The Marquess Has a Rival in Mrs Northwin', body: '' },
	{ part: 16, title: '무도회는 전쟁터', en: 'A Ballroom Is a Battlefield', body: '' },
	{ part: 16, title: '꼬박꼬박 답장을 쓰던 함장', en: 'The Captain Who Always Wrote Back', body: '' },
	{ part: 16, title: '위니베어라는 이름의 신사', en: 'A Gentleman by the Name of Winnie Bear', body: '' },
	{ part: 17, title: '여름에 사는 신사', en: 'A Gentleman Who Lives in Summer', body: '' },
	{ part: 17, title: '리스본의 리본과 나태의 죄', en: 'The Ribbons of Lisbon and the Sin of Sloth', body: '' },
	{ part: 17, title: '물에 잠긴 발목은 무죄인가', en: 'The Legality of an Ankle Under Water', body: '' },
	{ part: 17, title: '진열장 속 가장 오래된 수정', en: 'The Oldest Crystal in the Collection', body: '' },
	{ part: 17, title: '마흔세 시간만 위니로', en: 'Forty-Three Hours as Winnie', body: '' },
	{ part: 17, title: '낭만주의자와 인상주의자', en: 'A Romantic and an Impressionist', body: '' },
	{ part: 18, title: '예순아흐레가 지나도록 서명 하나 없이', en: 'Sixty-Nine Days and Still No Signature', body: '' },
	{ part: 18, title: '마침내 같은 배에', en: 'At Last, in the Same Boat', body: '' },
	{ part: 18, title: '찢어 버려도 좋은 서류 두 장', en: 'Two Documents to Be Torn Up', body: '' },
	{ part: 18, title: '다섯이면 좋겠어요', en: 'Five, If You Please', body: '' },
	{ part: 18, title: '번즈 함장의 뜻밖의 여린 마음', en: 'The Unusual Tenderness of Captain Burns', body: '' },
	{ part: 18, title: '봉사와 헌신의 차이에 관하여', en: 'On the Difference Between Service and Devotion', body: '' },
	{ part: 19, title: "서명 열두 개와 사라진 함장", en: "Twelve Signatures and a Missing Captain", body: '' },
	{ part: 19, title: "항구에서 시작된 뱃멀미", en: "A Case of Seasickness in Port", body: '' },
	{ part: 19, title: "해도실의 작은 반란", en: "A Mutiny in the Chart Room", body: '' },
	{ part: 19, title: "상륙 휴가를 위해 마련한 애인", en: "A Sweetheart for Shore Leave", body: '' },
	{ part: 19, title: "홍차 한 주전자와 딱 한 판만 더", en: "A Pot of Tea and One More Hand", body: '' },
	{ part: 19, title: "함장에게 물을 주는 법", en: "How to Water a Captain", body: '' },
	{ part: 20, title: "안개에 빠진 두 항해사", en: "Two Navigators in a Fog", body: '' },
	{ part: 20, title: "궁지에 몰린 해달은 문다", en: "A Sea Otter at Bay", body: '' },
	{ part: 20, title: "스콜이 열 번을 더 몰아친대도", en: "Were the Squall to Come Ten Times More", body: '' },
	{ part: 20, title: "꽃보다는 총을", en: "Guns Before Flowers", body: '' },
	{ part: 20, title: "소문을 잠재우려다 생긴 일", en: "The Perils of Putting a Rumour to Rest", body: '' },
	{ part: 20, title: "은발을 변호하는 한마디", en: "A Word in Favour of Silver Hair", body: '' },
	{ part: 20, title: "각도기의 또 다른 용도", en: "Another Use for a Protractor", body: '' },
	{ part: 20, title: "시월의 여름 대삼각형", en: "The Summer Triangle in October", body: '' },
	{ part: 21, title: "휘트모어 소위는 단것을 싫어한다", en: "Sub-Lieutenant Whitmore Has No Sweet Tooth", body: '' },
	{ part: 21, title: "구애라는 말이 홍차에 미치는 영향", en: "The Effect of Courtship upon a Cup of Tea", body: '' },
	{ part: 21, title: "나흘간의 휴가와 계단 한 층", en: "Four Days’ Leave and a Flight of Stairs", body: '' },
	{ part: 21, title: "수레국화 꽃잎과 일 번 승강장", en: "A Cornflower Petal and Platform One", body: '' },
	{ part: 21, title: "하필 두 곡이나", en: "Two Dances Too Many", body: '' },
	{ part: 21, title: "오후 세 시의 온실", en: "Three O’Clock in the Conservatory", body: '' },
	{ part: 21, title: "퀸즈 갬빗과 오라버니의 축복", en: "The Queen’s Gambit and a Brother’s Blessing", body: '' },
	{ part: 21, title: "내 남은 평생의 모든 야근", en: "All the Overtime of My Life", body: '' }
];
