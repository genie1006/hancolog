// header
        // m_nav
        $(".m_nav").click(function () {
            $(".nav").toggleClass("on");
            $(".m_nav").toggleClass("on");
        })
        // m_nav_resize
        let winW;
        winSize();
        function winSize() {
            winW = $(window).width();
            $(".nav").removeClass("on");
            $(".m_nav").removeClass("on");
        }
        $(window).resize(function () {
            winSize();
        })
        
// my_study
    // mystudies 데이터  
const savedMystudies  = localStorage.getItem('mystudies ')
const members = [
    { id: "user1", name: "도끼나은", profileImg: "./img/profile_Axe.png" },
    { id: "user2", name: "망치진희", profileImg: "./img/profile_Hammer.png" },
    { id: "user3", name: "송곳예영", profileImg: "./img/profile_Screwdriver.png" },
    { id: "user4", name: "쌍칼소연", profileImg: "./img/profile_Knife.png" },
    { id: "user5", name: "사포은아", profileImg: "./img/profile_sandpaper.png" },
    { id: "user6", name: "드릴영서", profileImg: "./img/profile_drill.png" },
    { id: "user7", name: "뺀찌도유", profileImg: "./img/profile_ pilers.png" },
    { id: "user8", name: "가위지혜", profileImg: "./img/profile_ scissors.png" },
]

const studies = [
    {
        id: 1,
        name: "싸움짱",
        newPost: 5,
        groupImg: "./img/study1.png",
        members: ["user1", "user2", "user3", "user4", "user5", "user6", "user7", "user8"],
        goals: [
            { authorId: "user1", achieved: true },
            { authorId: "user2", achieved: true },
            { authorId: "user3", achieved: true },
            { authorId: "user4", achieved: true },
            { authorId: "user5", achieved: true },
            { authorId: "user6", achieved: true },
            { authorId: "user7", achieved: true },
            { authorId: "user8", achieved: false },
        ],
        notices: [
            { id: "n1", title: "싸움짱 필독 안내", content: "서로를 존중하는 언어를 사용해 주세요. 저작권이 있는 도안은 무단 공유하지 않습니다. 판매 및 홍보 글은 운영진 승인 후 게시 가능합니다. 개인정보가 포함된 게시물은 작성하지 않도록 주의해 주세요.", authorId: "user1", date: "2026-06-25" },
            { id: "n2", title: "제 5회 오프라인 모임 공지", content: "싸움짱 제 5회 오프라인 모임 공지합니다. 일시 : 2026.07.25 토요일 12시 장소 : 인사동 쌈지길 별관 2층 준비물 : 개인 뜨개 함께 식사하고 디저트 먹으면서 뜨개하는 시간 가져봐요.", authorId: "user7", date: "2026-07-07" },
            { id: "n3", title: "이번 달 뜨개 챌린지", content: "목표: 하루 목표: 하루 30분 뜨개하기. 기간: 7월 1일 ~ 7월 31일 인증: 앱에서 매일 기록 또는 사진 업로드 목표 달성 시 특별 배지 지급합니다. 싸움짱 여러분의 많은 참여 바랍니다.", authorId: "user6", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "오늘 날씨랑 뜨개 너무 잘 어울리네요 ☔", content: "비 오는 날 따뜻한 차 마시면서 뜨개하니까 힐링됩니다.", authorId: "user3", date: "2026-07-10", img: "./img/study_post1.png" },
            { id: "p2", title: "뜨개 카페 다녀왔어요", content: "주말에 뜨개 모임이 있는 카페에 다녀왔는데 분위기가 정말 좋았어요. 저희 다음 모임 장소로 딱일듯. 다음에 저희 같이 가요", authorId: "user2", date: "2026-07-10", img: "./img/study_post2.png" },
            { id: "p3", title: "다들 뜨개는 언제 하세요?", content: "저는 퇴근 후 30분씩 하고 있는데, 다른 분들은 언제 뜨시는지 궁금해요!", authorId: "user1", date: "2026-07-09", img: "./img/study_post3.png" },
            { id: "p4", title: "안녕하세요😊", content: "안녕하세요, 새로 가입해서 가입인사드려요. 같이 뜨개해요~~", authorId: "user8", date: "2026-07-08", img: "./img/study_post4.png" },
            { id: "p5", title: "여름에도 뜨개하기 좋은 실 있을까요?", content: "면사 말고도 시원하게 사용할 수 있는 실 추천 부탁드립니다.", authorId: "user4", date: "2026-07-08", img: "./img/study_post5.png" },
            { id: "p6", title: "다음 작품 고민 중!", content: "목도리 다음에는 가방을 떠볼까 하는데 추천 작품 있을까요?", authorId: "user5", date: "2026-07-07", img: "./img/study_post6.png" },
        ]
    },
    {
        id: 2,
        name: "봄 뜨개 스터디",
        newPost: 2,
        groupImg: "./img/study2.png",
        members: ["user2", "user3", "user4", "user5", "user6", "user7"],
        goals: [
            { authorId: "user2", achieved: false },
            { authorId: "user3", achieved: true },
            { authorId: "user4", achieved: true },
            { authorId: "user5", achieved: false },
            { authorId: "user6", achieved: true },
            { authorId: "user7", achieved: true },
        ],
        notices: [
            { id: "n1", title: "싸움짱 필독 안내", content: "서로를 존중하는 언어를 사용해 주세요. 저작권이 있는 도안은 무단 공유하지 않습니다. 판매 및 홍보 글은 운영진 승인 후 게시 가능합니다. 개인정보가 포함된 게시물은 작성하지 않도록 주의해 주세요.", authorId: "user3", date: "2026-06-25" },
            { id: "n2", title: "신규 회원 안내", content: "자기소개를 작성해 주세요. 커뮤니티 이용 규칙을 확인해 주세요. 궁금한 점은 Q&A 게시판을 이용해 주세요.", authorId: "user5", date: "2026-07-07" },
            { id: "n3", title: "이번 주 정기 모임 안내", content: "일시: 7월 12일(일) 오후 2시 장소: 스튜디오 라운지 준비물: 개인 바늘, 실, 진행 중인 작품 처음 참여하시는 분도 편하게 오세요!", authorId: "user6", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "실 색상 추천 부탁드려요", content: "크림색 가디건을 뜨려고 하는데 베이지랑 아이보리 중 어떤 색이 더 예쁠까요?", authorId: "user5", date: "2026-07-10", img: "./img/study_post7.png" },
            { id: "p2", title: "뜨개하면서 보기 좋은 드라마 추천해주세요", content: "잔잔하게 틀어놓기 좋은 작품 있나요? 저는 거의 예능 틀어놓는데, 자꾸 시선을 빼았기네욬ㅋㅋ", authorId: "user2", date: "2026-07-10", img: "./img/study_post8.png" },
            { id: "p3", title: "완성작 선물했는데 너무 좋아하셨어요", content: "실수도 많았지만 완성하고 나니 정말 뿌듯하네요. 받으시는 분도 너무 좋아하셔서 선물주는 거에 중독되어버렸어요!!", authorId: "user3", date: "2026-07-09", img: "./img/study_post9.png" },
            { id: "p4", title: "새 실이 도착했어요!", content: "사진보다 실제 색감이 훨씬 예쁘네요. 근데 조금 뻣뻣한거 같아서 손목 아플 거 같아요ㅜ 혹시나 필요하신 분 있으실까 구매링크 공유합니다.", authorId: "user7", date: "2026-07-08", img: "./img/study_post10.png" },
            { id: "p5", title: "오늘 목표 달성 완료!", content: "50단 뜨기 성공했습니다. 내일도 이어서 해볼게요.", authorId: "user4", date: "2026-07-08", img: "./img/study_post11.png" },
            { id: "p6", title: "초보가 가장 많이 하는 실수는 뭘까요?", content: "미리 알고 시작하면 도움이 될 것 같아요.", authorId: "user3", date: "2026-07-07", img: "./img/study_post12.png" },
        ]
    },
    {
        id: 3,
        name: "몽실몽실",
        newPost: 6,
        groupImg: "./img/study3.png",
        members: ["user1", "user2", "user4", "user5", "user6", "user7", "user8"],
        goals: [
            { authorId: "user1", achieved: true },
            { authorId: "user2", achieved: false },
            { authorId: "user4", achieved: true },
            { authorId: "user5", achieved: false },
            { authorId: "user6", achieved: true },
            { authorId: "user7", achieved: true },
            { authorId: "user8", achieved: false },
        ],
        notices: [
            { id: "n1", title: "이용 수칙", content: "서로를 존중하는 언어를 사용해 주세요. 저작권이 있는 도안은 무단 공유하지 않습니다. 판매 및 홍보 글은 운영진 승인 후 게시 가능합니다. 개인정보가 포함된 게시물은 작성하지 않도록 주의해 주세요.", authorId: "user8", date: "2026-06-25" },
            { id: "n2", title: "등업 안내", content: "가입 시 인사해주시고, 등업신청 꼭 진행해주세요. 신청 방법은 자유게시판에 등업신청글 작성", authorId: "user5", date: "2026-07-07" },
            { id: "n3", title: "출석 이벤트", content: "몽실몽실 뜨개 출석 이벤트! 오늘 뜨개 목표 달성시 출석 인정 한달 챌린지 성공 시 뜨개 용품 지급", authorId: "user2", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "뜨개 루틴 만들기 성공!", content: "매일 저녁 20분씩 하니까 습관이 생겼어요.", authorId: "user3", date: "2026-07-10", img: "./img/study_post13.png" },
            { id: "p2", title: "🧶 첫 목도리 완성했어요!", content: "드디어 첫 작품을 완성했어요. 실수도 많았고, 코가 조금 삐뚤지만 너무 뿌듯하네요. 😊", authorId: "user2", date: "2026-07-10", img: "./img/study_post14.png" },
            { id: "p3", title: "이번 달 목표는 가디건 완성!", content: "꾸준히 기록하면서 완성해보려고 합니다. 함께 하실 분?", authorId: "user1", date: "2026-07-09", img: "./img/study_post15.png" },
            { id: "p4", title: "뜨개 모임 다녀온 후기", content: "처음이라 긴장했는데 다들 친절해서 즐거웠습니다. 다양한 작품을 보니 동기부여가 많이 됐어요. 오프모임 강추합니다.", authorId: "user1", date: "2026-07-08", img: "./img/study_post16.png" },
            { id: "p5", title: "오늘은 실 쇼핑만 했네요 😂", content: "계획보다 많이 사버렸습니다. 실장고 저장 완료. 모아놓으니 뿌듯하네요.", authorId: "user4", date: "2026-07-08", img: "./img/study_post17.png" },
            { id: "p6", title: "완성 인증합니다!", content: "완성 인증합니다!", authorId: "user5", date: "2026-07-07", img: "./img/study_post18.png" },
        ]
    },
    {
        id: 4,
        name: "Yarn Table",
        newPost: 10,
        groupImg: "./img/study4.png",
        members: ["user1", "user2", "user4", "user5",  "user7", "user8"],
        goals: [
            { authorId: "user1", achieved: false },
            { authorId: "user2", achieved: false },
            { authorId: "user4", achieved: true },
            { authorId: "user5", achieved: true },
            { authorId: "user7", achieved: true },
            { authorId: "user8", achieved: false },
        ],
        notices: [
            { id: "n1", title: "정기 뜨개 모임 모집", content: "7월 정기 모임 참가자를 모집합니다. 📍 일시 7월 19일(일) 오후 2시 📍 장소 루프 스튜디오 📍 준비물 개인 바늘 실 진행 중인 작품 초보자도 부담 없이 참여 가능합니다. 처음 오시는 분들도 편하게 신청해 주세요.", authorId: "user1", date: "2026-06-25" },
            { id: "n2", title: "완성 인증 이벤트 안내", content: "직접 만든 작품을 자랑해 주세요! 완성 인증 게시판에 사진을 올려주시면 좋아요 TOP5 선정 메인 페이지 소개 예쁜 작품 많이 기대하겠습니다.", authorId: "user7", date: "2026-07-07" },
            { id: "n3", title: "자유게시판 이용 안내", content: "자유게시판은 뜨개와 관련된 이야기를 자유롭게 나누는 공간입니다. 예를 들어 오늘 뜬 작품 소개 실 추천 질문하기 모임 후기 일상 이야기 등 편하게 작성해 주세요. 회원분들의 따뜻한 소통을 응원합니다.", authorId: "user6", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "뜨개하면서 듣는 플레이리스트 공유해요", content: "저는 내용 집중해야하는 드라마나 해외 컨텐츠는 어렵더라고요. 가사 신경 안써도 되는 잔잔한 재즈가 은근 잘 어울립니다. 마음도 편안해져요.", authorId: "user3", date: "2026-07-10", img: "./img/study_post19.png" },
            { id: "p2", title: "새 프로젝트 시작!", content: "이번에는 숄에 도전해보려고 합니다. 매번 키링 처럼 작은 것만 뜨다가 옷종류는 처음이라 걱정이 됩니다. 옷 뜰때 신경써야할 팁 있다면 말씀해주세요!", authorId: "user2", date: "2026-07-10", img: "./img/study_post20.png" },
            { id: "p3", title: "실이 자꾸 꼬이는데 팁 있을까요?", content: "구매하자니 괜히 돈 쓰는 거 같고 그냥 하자니 은근 힘들고 잘못하다 꼬이면 푸는데 더 힘쓰고.. 결국 사는게 정답일까요?", authorId: "user1", date: "2026-07-09", img: "./img/study_post21.png" },
            { id: "p4", title: "실패한 작품도 버리지 못하겠어요", content: "사이즈가 안맞거나 실수해서 구멍이 생겨버리는 작품들이 있는데, 푸르고 다시 하자니 엄두가 안나서 그냥 뒀던게 하나둘 쌓여 꽤 많아졌어요. 언젠가는 다시 풀어서 사용할 예정입니다.", authorId: "user8", date: "2026-07-08", img: "./img/study_post22.png" },
            { id: "p5", title: "바늘 추천 부탁드립니다", content: "금속 바늘과 대나무 바늘 중 어떤 게 더 편할까요?", authorId: "user4", date: "2026-07-08", img: "./img/study_post23.png" },
            { id: "p6", title: "UFO 작품 드디어 하나 끝냈습니다!", content: "몇 달 동안 미뤄둔 작품을 마무리했어요.", authorId: "user5", date: "2026-07-07", img: "./img/study_post24.png" },
        ]
    },
    {
        id: 5,
        name: "코모임",
        newPost: 4,
        groupImg: "./img/study5.png",
        members: ["user1", "user2", "user3", "user5", "user6"],
        goals: [
            { authorId: "user1", achieved: true },
            { authorId: "user2", achieved: true },
            { authorId: "user3", achieved: false },
            { authorId: "user5", achieved: true },
            { authorId: "user6", achieved: false },
        ],
        notices: [
            { id: "n1", title: "커뮤니티 이용 안내", content: "더 즐거운 커뮤니티를 위해 아래 사항을 꼭 지켜주세요. ✔ 서로 존중하는 댓글 작성하기 ✔ 저작권이 있는 도안은 무단 공유하지 않기 ✔ 광고 및 홍보 게시글은 운영진 승인 후 등록 가능 ✔ 비방 및 욕설이 포함된 게시글은 삭제될 수 있습니다. 모두가 편안한 공간을 함께 만들어 주세요.", authorId: "user1", date: "2026-06-25" },
            { id: "n2", title: "신규 회원 환영 이벤트", content: "신규 회원을 위한 작은 이벤트를 준비했습니다. 가입 후 자기소개 작성 오늘의 목표 설정 첫 기록 작성 위 3가지를 완료하면 환영 배지를 지급해드립니다. 첫 걸음을 함께 응원합니다. 🧶", authorId: "user7", date: "2026-07-07" },
            { id: "n3", title: "이번 달 인기 작품 소개", content: "회원분들의 가장 많은 사랑을 받은 작품입니다. 🏆 미니 파우치 🏆 버킷햇 🏆 네트백 이번 달에는 어떤 작품이 가장 많이 완성될지 기대됩니다.", authorId: "user6", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "뜨개하다가 손목이 아픈데 다들 괜찮으신가요?", content: "스트레칭 방법도 함께 알려주시면 감사하겠습니다.", authorId: "user3", date: "2026-07-10", img: "./img/study_post25.png" },
            { id: "p2", title: "첫 인형뜨기 도전 중입니다", content: "생각보다 난이도가 있네요.", authorId: "user2", date: "2026-07-10", img: "./img/study_post11.png" },
            { id: "p3", title: "손뜨개 선물은 역시 감동인 것 같아요", content: "직접 만든 거라 더 의미가 있었어요.", authorId: "user1", date: "2026-07-09", img: "./img/study_post12.png" },
            { id: "p4", title: "오늘도 출석합니다!", content: "15일 연속 기록 성공했습니다.", authorId: "user8", date: "2026-07-08", img: "./img/study_post18.png" },
            { id: "p5", title: "다들 가장 좋아하는 실 브랜드가 있나요?", content: "추천 부탁드립니다.", authorId: "user4", date: "2026-07-08", img: "./img/study_post9.png" },
            { id: "p6", title: "오늘은 진도가 안 나가네요", content: "괜히 풀었다 떴다만 반복했습니다. 😅", authorId: "user5", date: "2026-07-07", img: "./img/study_post20.png" },
        ]
    },
]
    // 데이터 채우기
studies.forEach(study => {
    document.querySelector('.sg_wrap').innerHTML += `
        <article class="swiper-slide sg_card" data-id="${study.id}">
            <div class="sg_info">
                <h4>${study.name}</h4>
                <p>
                    <span>새 글 <em>${study.newPost}</em>개</span>
                    <span>멤버 <em>${study.members.length}</em>명</span>
                </p>
            </div>
            <img src="${study.groupImg}" alt="${study.name}_그룹_프로필이미지">
        </article>
    `
})
    // 마지막에 그룹 추가하기 카드 추가
document.querySelector('.sg_wrap').innerHTML += `
    <article class="swiper-slide sg_card add_group">
        <div class="sg_info">
            <i class="fa-solid fa-plus"></i>
            <p>
                <span>그룹 추가하기</span>
            </p>
        </div>
    </article>
`

// 나의 스터디 그룹 Swiper 초기화
const sgSwiper = new Swiper('.sg_swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    freeMode: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
})

// 첫 번째 스터디 자동 선택
renderStudyDetail(studies[0])
$('.sg_card').first().addClass('active')

// 스터디 카드 클릭
$(document).on('click', '.sg_card', function() {
    const id = Number($(this).data('id'))
    const study = studies.find(s => s.id === id)
    if (!study) return

    $('.sg_card').removeClass('active')
    $(this).addClass('active')

    renderStudyDetail(study)
})

// 그룹별 컨텐츠 렌더링 함수
function renderStudyDetail(study) {
    // 목표 달성
    const goalsHtml = study.goals.map(goal => {
        const member = members.find(m => m.id === goal.authorId)
        return `
            <div class="swiper-slide goal_member ${goal.achieved ? 'achieved' : ''}">
                <img src="${member.profileImg}" alt="${member.name}_프로필">
                <span>${member.name}</span>
            </div>
        `
    }).join('')
    document.querySelector('.goal_wrap').innerHTML = goalsHtml

    // 목표 달성 멤버 기존 Swiper 제거 후 재초기화
    if (window.goalSwiper) window.goalSwiper.destroy(true, true)
    window.goalSwiper = new Swiper('.goal_swiper', {
        slidesPerView: '5.2',
         breakpoints: {
            480: {
                slidesPerView: 6,
            },
            768: {
                slidesPerView: 8,
            },
            1024: {
                slidesPerView: 9,
            },
        },
        spaceBetween: 20,
        freeMode: true,
    })
    
    // 공지사항 (3개)
    const noticesHtml = study.notices.slice(0, 3).map(notice => {
        const author = members.find(m => m.id === notice.authorId)
        return `
            <article class="notice_card">
                <div class="notice_info">
                    <h4>${notice.title}</h4>
                    <p>${notice.content}</p>
                </div>
                <div class="notice_meta">
                    <img src="${author.profileImg}" alt="${author.name}_프로필">
                    <span>${author.name}</span>
                    <span>${notice.date}</span>
                </div>
            </article>
        `
    }).join('')
    document.querySelector('.notice_wrap').innerHTML = noticesHtml

    // 자유게시판 (6개)
    const postsHtml = study.posts.slice(0, 6).map(post => {
        const author = members.find(m => m.id === post.authorId)
        return `
            <article class="post_card">
                <div class="post_info">
                    <h4>${post.title}</h4>
                    <p>${post.content}</p>
                    <div class="post_meta">
                        <img src="${author.profileImg}" alt="${author.name}_프로필">
                        <span>${author.name}</span>
                        <span>${post.date}</span>
                    </div>
                </div>
                ${post.img ? `<img class="post_img" src="${post.img}" alt="${post.title}_이미지">` : ''}
            </article>
        `
    }).join('')
    document.querySelector('.post_wrap').innerHTML = postsHtml
}

// 추천 그룹 Swiper 초기화
const recoSwiper = new Swiper('.reco_swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    freeMode: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
})


const recoStudies = [
    {
        id: 101, name: "대바늘연구소", desc: "대바늘 기법을 연구하고 공유하는 모임입니다.",
        groupImg: "./img/study6.png",
        members: ["user1", "user4", "user6"],
        goals: [
            { authorId: "user1", achieved: true },
            { authorId: "user4", achieved: true },
            { authorId: "user6", achieved: false },
        ],
        notices: [
            { id: "n1", title: "대바늘연구소 이용안내", content: "존중하는 언어를 사용해 주세요.", authorId: "user1", date: "2026-07-01" },
            { id: "n2", title: "이번 달 스터디 주제", content: "케이블 무늬 파고들기 진행합니다.", authorId: "user4", date: "2026-07-05" },
            { id: "n3", title: "정기모임 안내", content: "매주 화요일 오후 8시 온라인 모임.", authorId: "user6", date: "2026-07-08" },
        ],
        posts: [
            { id: "p1", title: "케이블 무늬 뜨는 법 정리했어요", content: "초보자분들도 쉽게 따라할 수 있게 정리해봤어요.", authorId: "user1", date: "2026-07-10", img: "./img/study_post3.png" },
            { id: "p2", title: "대바늘 사이즈 헷갈리는 분들 보세요", content: "호수별 정리표 공유합니다.", authorId: "user4", date: "2026-07-09", img: "./img/study_post4.png" },
            { id: "p3", title: "오늘 완성한 스웨터", content: "케이블 패턴 넣어봤어요.", authorId: "user6", date: "2026-07-08", img: "./img/study_post5.png" },
            { id: "p4", title: "다음 프로젝트 추천해주세요", content: "가디건 다음에 뭐가 좋을까요?", authorId: "user1", date: "2026-07-07", img: "./img/study_post6.png" },
            { id: "p5", title: "실 굵기별 바늘 추천", content: "정리해봤어요, 참고하세요!", authorId: "user4", date: "2026-07-06", img: "./img/study_post8.png" },
            { id: "p6", title: "인터시아 기법 질문있어요", content: "색 바뀌는 부분 처리가 어려워요.", authorId: "user6", date: "2026-07-05", img: "./img/study_post7.png" },
        ]
    },
    {
        id: 102, name: "실결", desc: "감성 가득 담아 분위기있는 작품들 공유해요.",
        groupImg: "./img/study7.png",
        members: ["user2", "user3", "user5"],
        goals: [
            { authorId: "user2", achieved: true },
            { authorId: "user3", achieved: false },
            { authorId: "user5", achieved: true },
        ],
        notices: [
            { id: "n1", title: "실결 소개", content: "감성 뜨개 공유하는 공간이에요.", authorId: "user2", date: "2026-07-02" },
            { id: "n2", title: "사진 업로드 팁", content: "자연광에서 찍으면 더 예뻐요!", authorId: "user3", date: "2026-07-06" },
            { id: "n3", title: "이달의 작품 선정 안내", content: "가장 좋아요 많은 작품 소개할게요.", authorId: "user5", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "가을 감성 목도리 완성", content: "따뜻한 브라운톤으로 떠봤어요.", authorId: "user2", date: "2026-07-10", img: "./img/study_post9.png" },
            { id: "p2", title: "빈티지 느낌 가방 어때요?", content: "실 색상 조합 고민중이에요.", authorId: "user3", date: "2026-07-09", img: "./img/study_post11.png" },
            { id: "p3", title: "오늘의 뜨개 공간 공유", content: "햇살 잘 드는 창가에서 떠요.", authorId: "user5", date: "2026-07-08", img: "./img/study_post13.png" },
            { id: "p4", title: "색감 조합 질문이요", content: "머스타드랑 잘 어울리는 색 있을까요?", authorId: "user2", date: "2026-07-07", img: "./img/study_post12.png" },
            { id: "p5", title: "완성작 모음 앨범", content: "이번 달 뜬 것들 모아봤어요.", authorId: "user3", date: "2026-07-06", img: "./img/study_post15.png" },
            { id: "p6", title: "실 라벨 모으는 취미 있으신 분?", content: "저만 그런가요 ㅋㅋ", authorId: "user5", date: "2026-07-05", img: "./img/study_post16.png" },
        ]
    },
    {
        id: 103, name: "뜨개초보", desc: "처음 시작하시는 분들 부담없이 같이 공부해보아요.",
        groupImg: "./img/study8.png",
        members: ["user1", "user2", "user7", "user8"],
        goals: [
            { authorId: "user1", achieved: false },
            { authorId: "user2", achieved: true },
            { authorId: "user7", achieved: true },
            { authorId: "user8", achieved: false },
        ],
        notices: [
            { id: "n1", title: "뜨개초보 가입 환영", content: "처음이라 어색해도 괜찮아요!", authorId: "user1", date: "2026-07-03" },
            { id: "n2", title: "기초 강의 영상 모음", content: "코잡기부터 차근차근 배워봐요.", authorId: "user7", date: "2026-07-07" },
            { id: "n3", title: "질문 게시판 이용법", content: "막히는 부분 사진과 함께 올려주세요.", authorId: "user8", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "첫 코잡기 성공했어요!", content: "드디어 첫 걸음 뗐습니다.", authorId: "user2", date: "2026-07-10", img: "./img/study_post17.png" },
            { id: "p2", title: "겉뜨기 안뜨기 헷갈려요", content: "구분하는 팁 있을까요?", authorId: "user1", date: "2026-07-09", img: "./img/study_post18.png" },
            { id: "p3", title: "첫 작품 완성! 목도리예요", content: "삐뚤빼뚤하지만 뿌듯해요.", authorId: "user7", date: "2026-07-08", img: "./img/study_post19.png" },
            { id: "p4", title: "바늘 종류 너무 많아서 고민이에요", content: "처음엔 뭐부터 사야할까요?", authorId: "user8", date: "2026-07-07", img: "./img/study_post20.png" },
            { id: "p5", title: "코가 자꾸 빠져요ㅠㅠ", content: "원인이 뭘까요?", authorId: "user2", date: "2026-07-06", img: "./img/study_post21.png" },
            { id: "p6", title: "다들 처음에 뭐 만드셨어요?", content: "궁금해서 여쭤봐요!", authorId: "user1", date: "2026-07-05", img: "./img/study_post22.png" },
        ]
    },
    {
        id: 104, name: "니팅클럽", desc: "부담없이 도안공유하실 분",
        groupImg: "./img/study9.png",
        members: ["user3", "user4", "user6"],
        goals: [
            { authorId: "user3", achieved: true },
            { authorId: "user4", achieved: true },
            { authorId: "user6", achieved: true },
        ],
        notices: [
            { id: "n1", title: "도안 공유 규칙", content: "저작권 있는 도안은 공유 불가합니다.", authorId: "user3", date: "2026-07-01" },
            { id: "n2", title: "무료 도안 사이트 모음", content: "추천 사이트 정리했어요.", authorId: "user4", date: "2026-07-05" },
            { id: "n3", title: "직접 만든 도안 올려주세요", content: "자작 도안 환영합니다!", authorId: "user6", date: "2026-07-08" },
        ],
        posts: [
            { id: "p1", title: "가방 도안 만들어봤어요", content: "직접 그려본 첫 도안이에요.", authorId: "user3", date: "2026-07-10", img: "./img/study_post21.png" },
            { id: "p2", title: "모자 도안 공유합니다", content: "무료로 사용하세요!", authorId: "user4", date: "2026-07-09", img: "./img/study_post23.png" },
            { id: "p3", title: "도안 읽는 법 질문이요", content: "기호 표시가 헷갈려요.", authorId: "user6", date: "2026-07-08", img: "./img/study_post24.png" },
            { id: "p4", title: "인형 도안 완성했어요", content: "귀엽게 나왔어요 ㅎㅎ", authorId: "user3", date: "2026-07-07", img: "./img/study_post25.png" },
            { id: "p5", title: "도안 변형하는 팁 있나요?", content: "사이즈 조절하고 싶어요.", authorId: "user4", date: "2026-07-06", img: "./img/study_post1.png" },
            { id: "p6", title: "같이 도안 스터디 해요", content: "매주 하나씩 분석해봐요.", authorId: "user6", date: "2026-07-05", img: "./img/study_post2.png" },
        ]
    },
    {
        id: 105, name: "실마루", desc: "좋은 실 정보 공유,공구합니다",
        groupImg: "./img/study10.png",
        members: ["user1", "user5", "user7", "user8"],
        goals: [
            { authorId: "user1", achieved: true },
            { authorId: "user5", achieved: false },
            { authorId: "user7", achieved: true },
            { authorId: "user8", achieved: true },
        ],
        notices: [
            { id: "n1", title: "실마루 공구 이용 안내", content: "공구는 매달 1회 진행됩니다.", authorId: "user1", date: "2026-07-02" },
            { id: "n2", title: "실 보관법 안내", content: "습기 없는 곳에 밀봉 보관하세요.", authorId: "user5", date: "2026-07-06" },
            { id: "n3", title: "이번 달 공구 실 소개", content: "울/아크릴 혼방 실 공구합니다.", authorId: "user7", date: "2026-07-09" },
        ],
        posts: [
            { id: "p1", title: "이 실 진짜 부드러워요 추천", content: "손목 안 아프고 좋아요.", authorId: "user5", date: "2026-07-10", img: "./img/study_post1.png" },
            { id: "p2", title: "공구 실 후기 남깁니다", content: "색상도 예쁘고 만족해요.", authorId: "user7", date: "2026-07-09", img: "./img/study_post4.png" },
            { id: "p3", title: "실 브랜드별 특징 정리", content: "비교 정리해봤어요.", authorId: "user8", date: "2026-07-08", img: "./img/study_post5.png" },
            { id: "p4", title: "저렴하게 실 사는 팁", content: "세일 시즌 공유합니다.", authorId: "user1", date: "2026-07-07", img: "./img/study_post6.png" },
            { id: "p5", title: "실 색상 실물과 다른 경우 있나요?", content: "화면이랑 미묘하게 다르더라구요.", authorId: "user5", date: "2026-07-06", img: "./img/study_post7.png" },
            { id: "p6", title: "다음 공구 요청 실 받습니다", content: "댓글로 남겨주세요!", authorId: "user7", date: "2026-07-05", img: "./img/study_post8.png" },
        ]
    },
]

// 가입하기 버튼 클릭 → 팝업 열기
$(document).on('click', '.reco_card .btn_small', function(e) {
    e.stopPropagation()
    const card = $(this).closest('.reco_card')
    const id = Number(card.data('id'))
    const reco = recoStudies.find(r => r.id === id)
    if (!reco) return

    // 팝업에 정보 채우기
    $('.reg_sg_info h4').text(reco.name)
    $('.reg_sg_info span').text(reco.desc)
    $('.register').data('recoId', reco.id)

    // 팝업 열기
    $('.register').addClass('on')
})

// 팝업 닫기
$('.register_close').click(function() {
    $('.register').removeClass('on')
})

// 프로필 사진 미리보기
$(document).on('change', '.register_img', function() {
    const fileName = $(this).val().split('\\').pop()
    $('.register_file_name').text(fileName)

    const file = this.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = function(e) {
        $('.register_img_preview').attr('src', e.target.result)
    }
    reader.readAsDataURL(file)
})

// 가입하기 저장
$('.register_save').click(function() {
    const nickname = $('.register_name').val()
    const profileImg = $('.register_img_preview').attr('src')

    if (!nickname.trim()) {
        alert('닉네임을 입력해주세요!')
        return
    }

    const recoId = $('.register').data('recoId')
    const reco = recoStudies.find(r => r.id === recoId)

    // 새 멤버로 등록 (나 자신)
    const myId = "user_me"
    if (!members.find(m => m.id === myId)) {
        members.push({ id: myId, name: nickname, profileImg })
    }

    // 추천 데이터를 그대로 studies에 추가 (나만 멤버로 합류)
    const newStudy = {
        ...reco,
        newPost: reco.posts.length,
        members: [...reco.members, myId]
    }
    studies.push(newStudy)
    

    studies.push(newStudy)

    // 사이드바 갱신
    $('.sg_wrap .sg_card:not(.add_group)').last().after(`
        <article class="swiper-slide sg_card" data-id="${newStudy.id}">
            <div class="sg_info">
                <h4>${newStudy.name}</h4>
                <p>
                    <span>새 글 <em>${newStudy.newPost}</em>개</span>
                    <span>멤버 <em>${newStudy.members.length}</em>명</span>
                </p>
            </div>
            <img src="${newStudy.groupImg}" alt="${newStudy.name}_그룹_프로필이미지">
        </article>
    `)
    sgSwiper.update()

    // 추천 목록에서 제거
    const recoIndex = recoStudies.findIndex(r => r.id === recoId)
    recoStudies.splice(recoIndex, 1)
    $(`.reco_wrap .reco_card[data-id="${recoId}"]`).remove()
    recoSwiper.update()

    // 팝업 닫기 + 초기화
    $('.register').removeClass('on')
    $('.register_name').val('')
    $('.register_img_preview').attr('src', './img/profile_basic.png')
    $('.register_file_name').text('선택된 파일 없음')

    // 새 그룹 자동 선택
    $('.sg_card').removeClass('active')
    $(`.sg_card[data-id="${newStudy.id}"]`).addClass('active')
    renderStudyDetail(newStudy)

    alert('가입이 완료됐어요!')
})
