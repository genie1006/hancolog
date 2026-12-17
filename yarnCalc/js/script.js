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


// 실 계산기
const yarnCalc = {
    // 작품별 면적 계산
    calcArea(type, sizes) {
        switch(type) {
            case '상의':
                return (sizes.chest * sizes.length * 2) + 
                       (sizes.sleeveCircle * sizes.sleeveLength * 2)
            case '하의':
                const avgCircle = (sizes.waist + sizes.hip) / 2 //허리랑 엉덩이 평균
                return avgCircle * sizes.length
            case '모자':
                return sizes.headCircle * sizes.height
            case '목도리, 기타':
                return sizes.length * sizes.width
            case '가방':
                // 앞뒤면 + 옆면 + 바닥면 + 끈
                return (sizes.width * sizes.height * 2) +  // 앞뒤
                       (sizes.depth * sizes.height * 2) +  // 옆면
                       (sizes.width * sizes.depth) +        // 바닥
                       (sizes.strapWidth * sizes.strapLength * sizes.strapCount) // 끈 * 개수
        }
    },

    // 두께별 계수
    thickness: {
        '3mm': 0.12,
        '5mm': 0.08,
        '7mm': 0.05,
        '9mm': 0.03
    },

    // 최종 계산
    calc(type, sizes, thick, ballLength) {
        const area = this.calcArea(type, sizes)
        const coeff = this.thickness[thick]
        const totalLength = area * coeff           // 필요한 실 길이(m)
        const balls = totalLength / ballLength      // 필요한 볼 수
        const ballsWithExtra = Math.ceil(balls * 1.1) // 여유분 10% 포함

        return {
            area: Math.round(area),
            totalLength: Math.round(totalLength),
            balls: Math.ceil(balls),
            ballsWithExtra
        }
    }
}

// 작품별 입력 필드
const sizeFields = {
    '상의': [
        { key: 'chest', label: '가슴둘레 (cm)' },
        { key: 'length', label: '기장 (cm)' },
        { key: 'sleeveCircle', label: '소매둘레 (cm)' },
        { key: 'sleeveLength', label: '소매길이 (cm)' },
    ],
    '하의': [
        { key: 'waist', label: '허리둘레 (cm)' },
        { key: 'hip', label: '엉덩이둘레 (cm)' },
        { key: 'length', label: '기장 (cm)' },
    ],
    '모자': [
        { key: 'headCircle', label: '머리둘레 (cm)' },
        { key: 'height', label: '높이 (cm)' },
    ],
    '가방': [
        { key: 'width', label: '가방 가로 (cm)' },
        { key: 'height', label: '가방 높이 (cm)' },
        { key: 'depth', label: '가방 깊이 (cm)' },
        { key: 'strapWidth', label: '끈 너비 (cm)' },
        { key: 'strapLength', label: '끈 길이 (cm)' },
        { key: 'strapCount', label: '끈 개수' },
    ],
    '목도리, 기타': [
        { key: 'length', label: '길이 (cm)' },
        { key: 'width', label: '너비 (cm)' },
    ],
}

// 작품 종류 선택하면 입력 필드 바꾸기
$('.calc_type').on('change', function() {
    const type = $(this).val()
    const fields = sizeFields[type]

    const html = fields.map(field => `
        <div class="calc_input_row">
            <label>${field.label}</label>
            <input type="number" class="size_input" data-key="${field.key}" inputmode="numeric" placeholder="0">
        </div>
    `).join('')

    $('.size_wrap').html(html).show()

    // 결과 초기화
    // $('.result_wrap').hide().html('')
})

// 계산하기 버튼
$('.calc_btn').on('click', function() {
    const type = $('.calc_type').val()
    const thick = $('.calc_thick').val()
    const ballWeight = Number($('.ball_weight').val()) // 1볼 무게(g)
    const ballLength = Number($('.ball_length').val()) // 1볼 길이(m)

    // 유효성 검사
    if (!type || type === '작품 선택') { alert('작품 종류를 선택해주세요!'); return }
    if (!thick || thick === '두께 선택') { alert('실 두께를 선택해주세요!'); return }
    if (!ballLength) { alert('실 1볼 길이를 입력해주세요!'); return }

    // 사이즈 입력값 읽기
    const sizes = {}
    let sizeValid = true
    $('.size_input').each(function() {
        const key = $(this).data('key')
        const val = Number($(this).val())
        if (!val) { sizeValid = false; return false }
        sizes[key] = val
    })
    if (!sizeValid) { alert('사이즈를 모두 입력해주세요!'); return }

    // 계산
    const result = yarnCalc.calc(type, sizes, thick, ballLength)

    // 결과 출력
    $('.result_card').html(`
        <div class="result_row">
            <span>작품 면적</span>
            <span>${result.area} cm²</span>
        </div>
        <div class="result_row">
            <span>필요한 실 길이</span>
            <span>${result.totalLength} m</span>
        </div>
        <div class="result_row">
            <span>필요한 볼 수</span>
            <span>${result.balls} 볼</span>
        </div>
        <div class="result_row highlight">
            <span>여유분 포함 추천</span>
            <span>${result.ballsWithExtra} 볼</span>
        </div>
    `).show()
})