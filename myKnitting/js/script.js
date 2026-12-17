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



// my_knit

// 나의 뜨개 사이드바

// 기본 데이터
const savedProjects = localStorage.getItem('projects')
const projects = savedProjects ? JSON.parse(savedProjects) : [
    {
        id: 1,
        name: "텀블러가방",
        category: "가방",
        startDate: "2026-07-02",
        goalDate: "2026-08-30",
        goalTimePerDay: 90, // 분
        // totalProgress: 62,
        timer: 5408, // 초 (오늘 누적)
        studyGroup: {
            enabled: true,
            groupName: "봄뜨개 스터디"
        },
        parts: [
            {
                id: "p1",
                name: "몸통",
                goalRow: 12,
                currentRow: 7,
                goalStitch: 60,
                currentStitch: 38,
                // progress: 80
            },
            {
                id: "p2",
                name: "어깨 끈",
                goalRow: 60,
                currentRow: 27,
                goalStitch: 5,
                currentStitch: 0,
                // progress: 45
            },
        ],
        diaries: [
            {
                id: 1,
                date: "2026-07-01",
                memo: "오늘 몸통 7단 완성!",
                img: "" // base64 이미지
            },
            {
                id: 2,
                date: "2026-07-03",
                memo: "어깨끈 시작했어요",
                img: ""
            },
        ],
    },
    {
        id: 2,
        name: "노란 가디건",
        category: "상의",
        startDate: "2026-05-12",
        goalDate: "2026-07-30",
        goalTimePerDay: 90, // 분
        // totalProgress: 62,
        timer: 0, // 초 (오늘 누적)
        studyGroup: {
            enabled: true,
            groupName: "봄뜨개 스터디"
        },
        parts: [
            {
                id: "p1",
                name: "몸통",
                goalRow: 70,
                currentRow: 70,
                goalStitch: 120,
                currentStitch: 120,
                // progress: 80
            },
            {
                id: "p2",
                name: "왼쪽 팔",
                goalRow: 130,
                currentRow: 27,
                goalStitch: 50,
                currentStitch: 50,
                // progress: 45
            },
            {
                id: "p3",
                name: "오른쪽 팔",
                goalRow: 130,
                currentRow: 0,
                goalStitch: 80,
                currentStitch: 0,
                // progress: 0
            },
        ],
        diaries: [
            {
                id: 1,
                date: "2026-06-25",
                memo: "오늘 몸통 7단 완성!",
                img: "./img/diary1.png" // base64 이미지
            },
            {
                id: 2,
                date: "2026-07-03",
                memo: "어깨끈 시작했어요",
                img: "./img/diary2.png"
            },
        ],

    },
]

// 진행률 채우기
projects.forEach(project => {
    // 파트별 progress 계산
    project.parts.forEach(part => {
        part.progress = Math.round((part.currentRow / part.goalRow) * 100)
    })

    // 전체 progress 계산
    const total = project.parts.reduce((sum, part) => sum + part.progress, 0)
    // reduce : 배열을 하나의 값으로 합침
    project.totalProgress = Math.round(total / project.parts.length)
})

// localStorage에 저장 (없으면 기본 데이터 저장)
if (!savedProjects) {
    localStorage.setItem('projects', JSON.stringify(projects))
}

// sidebar 채우기
projects.forEach(project => {
    // D-day 계산
    const today = new Date()
    const goal = new Date(project.goalDate)
    const diff = Math.ceil((goal - today) / (1000 * 60 * 60 * 24))
    // 초를 일로 변환 후 ceil 소수점올림
    const dday = diff > 0 ? `D-${diff}` : diff === 0 ? `D-day` : `D+${Math.abs(diff)}`
    // abs : 음수를 양수로 변환

    // 타이머 시→분 변환
    const timerMin = Math.floor(project.timer / 60)
    const timerHour = Math.floor(timerMin / 60)
    const timerRemain = timerMin % 60
    const timerText = timerHour > 0 ? `${timerHour}h ${timerRemain}m` : `${timerMin}m`

    document.querySelector('.project_list').innerHTML += `
                <li class="project_card" data-id="${project.id}">
                    <h4 class="name">${project.name}</h4>
                    <button class="btn_mini edit"><i class="fa-regular fa-pen-to-square"></i></button>
                    <div class="progress_wrap">
                        <div class="info">
                            <span>전체진행률</span>
                            <span class="totalProgress">${project.totalProgress}%</span>
                        </div>
                        <span class="gauge">
                            <span style="width: ${project.totalProgress}%"></span>
                        </span>
                    </div>
                    <div class="goal">
                        <span>목표 <em class="goalDate">${dday}</em></span>
                        <span>오늘 <em class="goalTimePerDay">${timerText}</em></span>
                    </div>
                </li>
            `
})

// 편집기능
// edit 버튼 클릭
$(document).on('click', '.sidebar .edit', function (e) {
    e.stopPropagation() // 카드 클릭 이벤트 방지

    const card = $(this).closest('.project_card')
    const id = Number(card.data('id'))

    if ($(window).width() <= 768) {
        // 모바일 → add.html로 이동하면서 id 전달
        location.href = `./add.html?id=${id}`
        return
    }
    
    const project = projects.find(p => p.id === id)

    // 모달에 기존 데이터 채우기
    $('.add_basic .name').val(project.name)
    $('.add_basic .category').val(project.category)
    $('.add_basic .startDate').val(project.startDate)
    $('.add_goal .goalDate').val(project.goalDate)
    $('.goal_time input[type="number"]').val(project.goalTimePerDay)

    // 파트 채우기 - 기존 파트 지우고 새로 채우기
    $('.add_part_wrap .add_part').remove()
    project.parts.forEach(part => {
        $('.part_add').before(`
                    <div class="add_part">
                        <input type="text" class="parts_name" placeholder="파트이름" value="${part.name}">
                        <button class="btn_mini delete"><i class="fa-regular fa-trash-can"></i></button>
                        <input type="number" class="parts_goalRow" placeholder="목표 단수" value="${part.goalRow}">
                        <input type="number" class="parts_goalStitch" placeholder="목표 코수" value="${part.goalStitch}">
                    </div>
                `)
    })

    // 수정 중인 id 저장
    $('.modal_wrap').data('editId', id)

    // 모달 열기
    $('.modal_wrap').addClass('on')
})

// detail 채우기

// 렌더링 함수
function renderDetail(project) {
    document.querySelector('.detail').innerHTML = `
                <li>
                    <article class="basic">
                        <h2 class="name">${project.name}</h2>
                        <div class="time">
                            <span>오늘 뜨개 시간</span>
                            <span class="timer">00:00:00</span>
                            <div class="time_btn">
                                <button class="btn_small start"><i class="fa-solid fa-play"></i>시작</button>
                                <button class="btn_small puase"><i class="fa-solid fa-pause"></i>정지</button>
                                <button class="btn_small save">저장</button>
                                <button class="btn_small reset"><i class="fa-solid fa-arrow-rotate-right"></i>초기화</button>
                            </div>
                        </div>
                        <div class="progress_wrap">
                            <div class="info">
                                <span>전체진행률</span>
                                <span class="totalProgress">${project.totalProgress}%</span>
                            </div>
                            <span class="gauge">
                            <span style="width: ${project.totalProgress}%"></span>
                            </span>
                        </div>
                    </article>

                    <article class="part_wrap">
                        <h2>파트선택</h2>
                        <div class="parts">
                        ${project.parts.map((part, index) => `
                            <button class="p_name tab_btn" data-index="${index}">${part.name}</button>
                            <div class="p_cont tab_cont" data-index="${index}">
                                <div class="progress_wrap">
                                    <div class="info">
                                        <span>파트별 진행률</span>
                                        
                                        <span class="progress">${part.progress}%</span>
                                    </div>
                                    <span class="gauge">
                                        <span style="width: ${part.progress}%"></span>
                                    </span>
                                </div>
                                <div class="p_add">
                                    <div class="row_add">
                                        <span>단수추가
                                            <span class="currentRow current">${part.currentRow}<em class="goalRow goal"> / ${part.goalRow}단</em></span>
                                        </span>
                                        <div class="btn_num">
                                            <button class="btn_small minus"><i class="fa-solid fa-minus"></i></button>
                                            <input type="number" inputmode="numeric" value="1">
                                            <button class="btn_small plus"><i class="fa-solid fa-plus"></i></button>
                                        </div>
                                        <button class="btn_small add">추가</button>
                                    </div>   
                                    <div class="stitch_add">
                                        <span>코수추가
                                            <span class="currentRow current">${part.currentStitch}<em class="goalRow goal"> / ${part.goalStitch}코</em></span>
                                        </span>
                                        <div class="btn_num">
                                            <button class="btn_small minus"><i class="fa-solid fa-minus"></i></button>
                                            <input type="number" inputmode="numeric" value="1">
                                            <button class="btn_small plus"><i class="fa-solid fa-plus"></i></button>
                                        </div>
                                        <button class="btn_small add">추가</button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                        </div>
                    </article>

                    <article class="diary">
                        <h2>뜨개일기</h2>

                        <div class="calendar">
                            <div class="cal_btn">
                                <div class="btn_left">
                                    <i class="fa-solid fa-angles-left"></i>
                                    <i class="fa-solid fa-angle-left"></i>
                                </div>
                                <div class="btn_rigth">
                                    <i class="fa-solid fa-angle-right"></i>
                                    <i class="fa-solid fa-angles-right"></i>
                                </div>
                            </div>
                            <table>
                                <caption></caption>
                                <thead>
                                    <tr>
                                        <th class="sun">일</th>
                                        <th>월</th>
                                        <th>화</th>
                                        <th>수</th>
                                        <th>목</th>
                                        <th>금</th>
                                        <th class="sat">토</th>
                                    </tr>
                                </thead>
                                <tbody></tbody>
                            </table>
                        </div>
                        <button class="btn_big add"><i class="fa-solid fa-plus"></i> 일기 쓰기</button>
                        
                        <div class="diary_modal_wrap">
                            <div class="diary_modal">
                                <button class="diary_modal_close btn_mini"><i class="fa-solid fa-xmark"></i></button>
                                <h4>일기 쓰기</h4>
                                <div class="diary_form">
                                    <input type="date" class="diary_date">
                                    <div class="diary_img_wrap">
                                        <input type="file" id="diary_img" class="diary_img" accept="image/*">
                                        <span class="diary_file_name">선택된 파일 없음</span>
                                        <label for="diary_img" class="img_add btn_small"><i class="fa-solid fa-camera"></i> 사진 추가</label>
                                        <img class="diary_img_preview" src="" alt="미리보기">
                                    </div>
                                    <textarea class="diary_memo" placeholder="오늘의 뜨개 기록을 남겨보세요!" maxlength="200"></textarea>
                                    <div class="count_wrap">
                                        <span class="memo_count">0</span>
                                        <em> / 200</em>
                                    </div>
                                </div>
                                <button class="btn_big diary_save">저장</button>
                            </div>
                        </div>

                    </article>
                </li>
            `

    const now = new Date()
    renderCalendar(now.getFullYear(), now.getMonth() + 1, project)

// 타이머
    let timerInterval = null
    let seconds = project.timer // 기존 저장된 시간에서 시작

    // 화면에 시간 표시
    function updateTimerDisplay() {
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0')
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
        const s = String(seconds % 60).padStart(2, '0')
        $('.timer').text(`${h}:${m}:${s}`)
    }
    updateTimerDisplay() // 처음에 기존 시간 바로 표시

    // 시작
    $('.time_btn .start').click(function () {
        if (timerInterval) return // 이미 실행 중이면 무시
        timerInterval = setInterval(() => {
            seconds++
            updateTimerDisplay()
        }, 1000)
        $('.time_btn').addClass('on')
    })

    // 정지
    $('.time_btn .puase').click(function () {
        clearInterval(timerInterval)
        timerInterval = null
        $('.time_btn').removeClass('on')
    })

    // 저장
    $('.time_btn .save').click(function () {
        project.timer = seconds // 데이터에 저장
        localStorage.setItem('projects', JSON.stringify(projects))
        alert('저장완료')
    })

    // 초기화
    $('.time_btn .reset').click(function () {
        clearInterval(timerInterval)
        timerInterval = null
        seconds = 0
        updateTimerDisplay()
        $('.time_btn').removeClass('on')
    })

// 파트
    // 탭버튼
    $(".part_wrap .tab_btn").click(function () {
        const index = $(this).data("index")

        $(".tab_btn").removeClass("active")
        $(this).addClass("active")

        $(".tab_cont").removeClass("on")
        $(`.tab_cont[data-index="${index}"]`).addClass("on")
    })

    // 첫 번째 탭 자동 선택
    $(".tab_btn").first().addClass("active")
    $(".tab_cont").first().addClass("on")

    // 단수 추가
    $(document).off('click', '.row_add .add').on('click', '.row_add .add', function () {
        const val = Number($(this).siblings('.btn_num').find('input').val())
        const index = $(this).closest('.tab_cont').data('index')

        const newRow = project.parts[index].currentRow + val

        // 목표 단수 초과하면 막기
        if (newRow > project.parts[index].goalRow) {
            alert('목표 단수를 초과할 수 없습니다.')
            return
        }

        project.parts[index].currentRow += val

        // 진행률 재계산
        project.parts[index].progress = Math.round((project.parts[index].currentRow / project.parts[index].goalRow) * 100)
        const total = project.parts.reduce((sum, part) => sum + part.progress, 0)
        project.totalProgress = Math.round(total / project.parts.length)
        

        // 화면 업데이트
        $(this).closest('.row_add').find('.current').html(`${project.parts[index].currentRow}<em class="goalRow goal"> / ${project.parts[index].goalRow}단</em>`)
        $(this).closest('.tab_cont').find('.progress').text(project.parts[index].progress + '%')
        $(this).closest('.tab_cont').find('.gauge > span').css('width', project.parts[index].progress + '%')
        $('.basic .totalProgress').text(project.totalProgress + '%')
        $('.basic .progress_wrap .gauge > span').css('width', project.totalProgress + '%')

        // localStorage 저장
        localStorage.setItem('projects', JSON.stringify(projects))
    })

    // 코수 추가
    $(document).off('click', '.stitch_add .btn_small.add').on('click', '.stitch_add .btn_small.add', function () {
        const val = Number($(this).siblings('.btn_num').find('input').val())
        const index = $(this).closest('.tab_cont').data('index')

        const newStitch = project.parts[index].currentStitch + val

        // 목표 코수 초과하면 막기
        if (newStitch > project.parts[index].goalStitch) {
            alert('목표 코수를 초과할 수 없어요!')
            return
        }

        project.parts[index].currentStitch += val

        // 목표 코수 도달하면
        if (project.parts[index].currentStitch === project.parts[index].goalStitch) {
            project.parts[index].currentRow += 1  // 단수 +1
            project.parts[index].currentStitch = 0  // 코수 0으로 리셋

            // 단수 화면 업데이트
            $(this).closest('.p_add').find('.row_add .current').html(`${project.parts[index].currentRow}<em class="goalRow goal"> / ${project.parts[index].goalRow}단</em>`)
        }

        // 진행률 재계산
        project.parts[index].progress = Math.round((project.parts[index].currentRow / project.parts[index].goalRow) * 100)
        const total = project.parts.reduce((sum, part) => sum + part.progress, 0)
        project.totalProgress = Math.round(total / project.parts.length)


        // 코수 화면 업데이트
        $(this).closest('.stitch_add').find('.current').html(`${project.parts[index].currentStitch}<em class="goalRow goal"> / ${project.parts[index].goalStitch}코</em>`)

        // 진행률 화면 업데이트
        $(this).closest('.tab_cont').find('.progress').text(project.parts[index].progress + '%')
        $(this).closest('.tab_cont').find('.gauge > span').css('width', project.parts[index].progress + '%')
        $('.basic .totalProgress').text(project.totalProgress + '%')
        $('.basic .progress_wrap .gauge > span').css('width', project.totalProgress + '%')

        // localStorage 저장
        localStorage.setItem('projects', JSON.stringify(projects))
    })

// 일기
    // 달력 이전/다음 버튼
    let calYear = now.getFullYear()
    let calMonth = now.getMonth() + 1

    // 이전 년도
    $(document).on('click', '.btn_left .fa-angles-left', function () {
        calYear--
        renderCalendar(calYear, calMonth, project)
    })

    // 이전 달
    $(document).on('click', '.btn_left .fa-angle-left', function () {
        calMonth--
        if (calMonth < 1) {
            calMonth = 12
            calYear--
        }
        renderCalendar(calYear, calMonth, project)
    })

    // 다음 달
    $(document).on('click', '.btn_rigth .fa-angle-right', function () {
        calMonth++
        if (calMonth > 12) {
            calMonth = 1
            calYear++
        }
        renderCalendar(calYear, calMonth, project)
    })

    // 다음 년도
    $(document).on('click', '.btn_rigth .fa-angles-right', function () {
        calYear++
        renderCalendar(calYear, calMonth, project)
    })

    // 날짜 선택하면 기존 일기 불러오기
    $(document).on('change', '.diary_date', function() {
        const date = $(this).val()
        const diary = project.diaries.find(d => d.date === date)

        if (diary) {
            $('.diary_memo').val(diary.memo)
            $('.memo_count').text(`${diary.memo.length} / 200`)
            if (diary.img) {
                $('.diary_img_preview').attr('src', diary.img).show()
                const imgName = diary.img.startsWith('data:') 
                    ? '기존 이미지' 
                    : diary.img.split('/').pop()
                $('.diary_file_name').text(imgName)
            } else {
                // 일기는 있는데 이미지 없는 경우
                $('.diary_img_preview').hide().attr('src', '')
                $('.diary_file_name').text('선택된 파일 없음')
            }
            alert('이 날짜에 작성된 일기가 있어요. 수정할 수 있어요!')
        } else {
            // 일기 없는 날짜 → 전부 초기화
            $('.diary_memo').val('')
            $('.memo_count').text('0')
            $('.diary_img_preview').hide().attr('src', '')
            $('.diary_file_name').text('선택된 파일 없음')
        }
    })

    // 일기 저장
    $(document).on('click', '.diary_save', function () {
        const date = $('.diary_date').val()
        const memo = $('.diary_memo').val()
        const img = $('.diary_img_preview').attr('src') || ''

        // 유효성 검사
        if (!date) {
            alert('날짜를 선택해주세요!')
            return
        }
        if (!memo.trim()) {
            alert('내용을 입력해주세요!')
            return
        }

        // 같은 날짜 일기 있는지 확인
        const existing = project.diaries.findIndex(d => d.date === date)

        if (existing !== -1) {
            // 있으면 덮어쓰기
            project.diaries[existing] = {
                id: project.diaries[existing].id,
                date, memo, img
            }
        } else {
            // 없으면 새로 추가
            project.diaries.push({
                id: Date.now(),
                date, memo, img
            })
        }

        // localStorage 저장
        localStorage.setItem('projects', JSON.stringify(projects))

        // 모달 닫고 달력 새로고침
        $('.diary_modal_wrap').removeClass('on')
        const now = new Date()
        renderCalendar(now.getFullYear(), now.getMonth() + 1, project)

        // 입력값 초기화
        $('.diary_date').val('')
        $('.diary_memo').val('')
        $('.diary_img_preview').hide().attr('src', '')
        $('.diary_file_name').text('선택된 파일 없음')
        $('.memo_count').text('0')
    })

    // 일기보기
    $(document).on('click', '.diary_pre span', function () {
        const day = $(this).closest('.td_inner').find('.date').text()
        const year = $('.calendar table').data('year')
        const month = String($('.calendar table').data('month')).padStart(2, '0')
        const fullDate = `${year}-${month}-${String(day).padStart(2, '0')}`

        const diary = project.diaries.find(d => d.date === fullDate)
        if (!diary) return

        $('.diary_date').val(diary.date)
        $('.diary_memo').val(diary.memo)
        $('.memo_count').text(`${diary.memo.length}`)
        if (diary.img) {
            $('.diary_img_preview').attr('src', diary.img).show()
            // base64면 '기존 이미지' 텍스트로, 경로면 파일명만 추출
            const imgName = diary.img.startsWith('data:') 
                ? '기존 이미지' 
                : diary.img.split('/').pop()
            $('.diary_file_name').text(imgName)
        } else {
            $('.diary_img_preview').hide().attr('src', '')
            $('.diary_file_name').text('선택된 파일 없음')
        }

        $('.diary_modal_wrap').data('editDate', diary.date).addClass('on')
    })
} // 렌더링 끝

// 첫번째 카드 자동 선택
if (projects.length > 0 && $(window).width() > 768) {
    renderDetail(projects[0])
    document.querySelector('.project_card').classList.add('active')
}

// 카드 클릭 시 해당 카드 디테일 채우기   
document.querySelector('.project_list').addEventListener('click', (e) => {
    const card = e.target.closest('.project_card')
    if (!card) return

    console.log('width:', $(window).width())
    console.log('768 이하?', $(window).width() <= 768)

    // active 클래스 이동
    if ($(window).width() <= 768) {
        // 모바일 → 상세 페이지로 이동
        location.href = `./detail.html?id=${card.dataset.id}`
        return
    } else {
        // PC → 사이드 패널
        // active 클래스 이동
        document.querySelectorAll('.project_card').forEach(c => c.classList.remove('active'))
        card.classList.add('active')
        const project = projects.find(p => p.id === Number(card.dataset.id))
        renderDetail(project)
    }
})

// btn_num +/- 버튼
$(document).on('click', '.btn_num .plus', function () {
    const input = $(this).siblings('input')
    let val = Number(input.val())
    val++
    input.val(val)
})

$(document).on('click', '.btn_num .minus', function () {
    const input = $(this).siblings('input')
    let val = Number(input.val())
    if (val > 1) val--
    input.val(val)
})

// 단수/코수 추가용 btn_num은 음수 가능
$(document).on('click', '.p_add .btn_num .minus', function () {
    const input = $(this).siblings('input')
    let val = Number(input.val())
    val--  // 조건 없이 그냥 감소
    input.val(val)
})

// 달력만들기
function renderCalendar(year, month, project) {
    const diaries = project.diaries || [] // diaries 없으면 빈 배열
    // 해당 월 1일이 무슨 요일인지
    const firstDay = new Date(year, month - 1, 1).getDay()
    // 해당 월 마지막 날짜
    const lastDate = new Date(year, month, 0).getDate()

    let html = ''
    let day = 1
    let started = false

    for (let week = 0; week < 6; week++) {
        html += '<tr>'
        for (let d = 0; d < 7; d++) {
            if (!started && d === firstDay) started = true
            if (!started || day > lastDate) {
                html += '<td></td>'
            } else {
                const cls = d === 0 ? 'sun' : d === 6 ? 'sat' : ''

                // 해당 날짜에 일기 있는지 확인
                const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                const diary = diaries.find(d => d.date === dateStr)

                html += `
                            <td class="${cls}">
                                <div class="td_inner">
                                    <em class="date">${day}</em>
                                    <div class="diary_pre">
                                        ${diary && diary.img ? `<img src="${diary.img}" alt="${dateStr}_뜨개기록">` : ''}
                                        ${diary ? `<span>일기보기</span>` : ''}
                                    </div>
                                </div>
                            </td>
                        `
                day++
            }
        }
        html += '</tr>'
        if (day > lastDate) break
    }

    $('.calendar table caption').text(`${month}월`)
    $('.calendar table tbody').html(html)

    $('.calendar table').data('year', year).data('month', month)
}

// 일기 쓰기
// 일기 모달 열기
$(document).on('click', '.diary .btn_big.add', function() {
    if ($(window).width() <= 768) {
        const projectId = // 현재 작품 id
        location.href = `./diary-add.html?id=${projectId}`
    } else {
        $('.diary_modal_wrap').addClass('on')
    }
})

// 닫기
$(document).on('click', '.diary_modal_close', function () {
    $('.diary_modal_wrap').removeClass('on')
})

// 사진 선택하면 미리보기
$(document).on('change', '.diary_img', function () {
    const fileName = $(this).val().split('\\').pop() // 파일명만 추출
    $('.diary_file_name').text(fileName)

    const file = this.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = function (e) {
        $('.diary_img_preview').attr('src', e.target.result).show()
    }
    reader.readAsDataURL(file) // base64로 변환
})

// 일기 텍스트 카운트
$(document).on('input', '.diary_memo', function () {
    const len = $(this).val().length
    $('.memo_count').text(`${len}`)
})



// 작품추가 modal

// 열기
$('.sidebar>.btn_big.add').click(function () {
    if ($(window).width() > 768) {
        $('.modal_wrap').addClass('on')
    } else {
        location.href = './add.html'
    }
})

// 닫기
$('.modal_close').click(function () {
    $('.modal_wrap').removeClass('on')
})

// 파트추가
$(document).on('click', '.part_add', function() {
    $(this).closest('.add_part').after(`
        <div class="add_part">
            <input type="text" class="parts_name" placeholder="파트이름">
            <div class="btn_group">
                <button class="btn_mini part_add"><i class="fa-solid fa-plus"></i></button>
                <button class="btn_mini delete"><i class="fa-regular fa-trash-can"></i></button>
            </div>
            <input type="number" class="parts_goalRow" placeholder="목표 단수">
            <input type="number" class="parts_goalStitch" placeholder="목표 코수">
        </div>
    `)
})

// 파트 삭제
$(document).on('click', '.delete', function() {
    const partCount = $('.add_part').length
    if (partCount <= 1) {
        alert('파트는 최소 1개 이상이어야 해요!')
        return
    }
    $(this).closest('.add_part').remove()
})


// 스터디 공유 스위치
$('.add_sg .swich').click(function () {
    $(this).toggleClass('on')
    // on이면 select 보이고, off면 숨기기
    if ($(this).hasClass('on')) {
        $('.add_sg select').prop('disabled', false)
    } else {
        $('.add_sg select').prop('disabled', true)
    }
})

// 처음엔 disabled
$('.add_sg select').prop('disabled', true)
//prop('disabled', true/false) : 선택 가능 여부를 껐다 켜기

// 저장 버튼
$('.modal>.btn_big.save').click(function () {
    // 입력값 읽기
    const name = $('.add_basic .name').val()
    const category = $('.add_basic .category').val()
    const startDate = $('.add_basic .startDate').val()
    const goalDate = $('.add_goal .goalDate').val()
    const goalTimePerDay = Number($('.goal_time input[type="number"]').val())

    // 유효성 검사
    if (!name.trim()) {
        alert('작품 이름을 입력해주세요!')
        return
    }
    if (!category || category === '카테고리 선택') {
        alert('카테고리를 선택해주세요!')
        return
    }
    if (!startDate) {
        alert('시작일을 선택해주세요!')
        return
    }
    if (!goalDate) {
        alert('목표일을 선택해주세요!')
        return
    }
    if (goalDate <= startDate) {
        alert('목표일은 시작일보다 이후여야 해요!')
        return
    }

    // 파트 유효성 검사
    let partValid = true
    $('.add_part').each(function () {
        const partName = $(this).find('.parts_name').val()
        const goalRow = $(this).find('.parts_goalRow').val()
        const goalStitch = $(this).find('.parts_goalStitch').val()
        if (!partName.trim() || !goalRow || !goalStitch) {
            partValid = false
            return false // each 중단
        }
    })
    if (!partValid) {
        alert('파트 정보를 모두 입력해주세요!')
        return
    }

    // 파트 읽기
    const parts = []
    $('.add_part').each(function (index) {
        parts.push({
            id: `p${index + 1}`,
            name: $(this).find('.parts_name').val(),
            goalRow: Number($(this).find('.parts_goalRow').val()),
            currentRow: 0,
            goalStitch: Number($(this).find('.parts_goalStitch').val()),
            currentStitch: 0
        })
    })

    // 기존 데이터 id 읽기
    const editId = $('.modal_wrap').data('editId')

    // 수정인지 신규인지 구분하여 저장
    if (editId) {
        // 수정
        const index = projects.findIndex(p => p.id === editId)
        projects[index] = { ...projects[index], name, category, startDate, goalDate, goalTimePerDay, parts }
        $('.modal_wrap').removeData('editId')
    } else {
        // 신규 추가
        const newProject = {
            id: Date.now(),
            name, category, startDate, goalDate, goalTimePerDay,
            timer: 0,
            diaries: [],
            studyGroup: { enabled: $('.swich').hasClass('on'), groupName: $('.add_sg select').val() || '' },
            parts
        }
        projects.push(newProject)
    }

    // 로컬스토리지 저장
    localStorage.setItem('projects', JSON.stringify(projects))
    location.reload() // 페이지 새로고침
})