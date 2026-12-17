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
        




// 데이터 불러오기
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [
    {
        id: 1,
        name: "램스울 100% 중세사 베이지",
        url: "https://www.annknitting.com/shop/shopdetail.html?branduid=1000002271&ref=naver_open&n_media=27758&n_query=%EB%9E%A8%EC%8A%A4%EC%9A%B8100%25&n_rank=1&n_ad_group=grp-a001-02-000000030322087&n_ad=nad-a001-02-000000211874390&n_campaign_type=2&n_mall_id=annknitting&n_mall_pid=1000002271&n_ad_group_type=2&n_match=3&NaPm=ct%3Dmrn2258r%7Cci%3DER53b13e1a-80d5-11f1-ac4a-ca5d8a12ad1a%7Ctr%3Dpla%7Chk%3D7a8b614f6a5ac96e77952ada4dd89e7236d3fdc5%7Cnacn%3DxQfpCACMYAnuB",
        price: "12,000원",
        category: "실",
        memo: "베이지랑 크림 중에 고민중, 다음 가디건 뜰 때 사기"
    },
    {
        id: 2,
        name: "클로버 대바늘 세트 4mm-8mm",
        url: "https://www.coupang.com/vp/products/9182379495",
        price: "35,000원",
        category: "바늘",
        memo: "지금 쓰는 바늘 너무 낡아서 교체 필요"
    },
    {
        id: 3,
        name: "봄 가디건 도안 - 입문자용",
        url: "https://blog.naver.com/inesknittingcrochet/224254222158?isInf=true&trackingCode=naver_etc",
        price: "8,000원",
        category: "도안",
        memo: "리뷰 보니까 진짜 쉽다고 함, 다음 작품으로 도전해보기"
    },
]

// 목록 렌더링
function renderWishlist(category = '전체') {
    const filtered = category === '전체'
        ? wishlist
        : wishlist.filter(item => item.category === category)

    if (filtered.length === 0) {
        $('.wish_wrap').html('<p class="wish_empty">아직 위시리스트가 없어요!</p>')
        return
    }

    const html = filtered.map(item => `
        <li class="wish_card" data-id="${item.id}">
            <div>
                <h4 class="wish_name_text">${item.name}</h4>
                <div class="btn_group">
                    <span class="wish_category_badge">${item.category}</span>
                    <button class="btn_mini wish_delete"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            </div>

            <div>
                <span class="wish_price_text">${item.price || ''}</span>
                <a href="${item.url}" target="_blank" class="wish_link btn_small">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> 링크 열기
                </a>
            </div>

            <p class="wish_memo_text">${item.memo || ''}</p>
        </li>
    `).join('')

    $('.wish_wrap').html(html)
}

// 추가하기
$('.wish_add').on('click', function() {
    const name = $('.wish_name').val()
    const url = $('.wish_url').val()
    const price = $('.wish_price').val()
    const category = $('.wish_category').val()
    const memo = $('.wish_memo').val()

    // 유효성 검사
    if (!name.trim()) { alert('상품명을 입력해주세요!'); return }
    if (!url.trim()) { alert('링크를 입력해주세요!'); return }
    if (!category || category === '카테고리 선택') { alert('카테고리를 선택해주세요!'); return }

    // 추가
    const newItem = {
        id: Date.now(),
        name, url, price, category, memo
    }

    wishlist.push(newItem)
    localStorage.setItem('wishlist', JSON.stringify(wishlist))

    // 폼 초기화
    $('.wish_name').val('')
    $('.wish_url').val('')
    $('.wish_price').val('')
    $('.wish_category').val('카테고리 선택')
    $('.wish_memo').val('')

    // 목록 새로고침
    renderWishlist()
    alert('추가됐어요!')
})

// 삭제
$(document).on('click', '.wish_delete', function() {
    const id = Number($(this).closest('.wish_card').data('id'))
    wishlist = wishlist.filter(item => item.id !== id)
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
    renderWishlist($('.filter_btn.active').data('category'))
})

// 카테고리 필터
$('.wish_filter').on('click', '.filter_btn', function() {
    $('.filter_btn').removeClass('active')
    $(this).addClass('active')
    const category = $(this).data('category')
    renderWishlist(category)
})

// 초기 렌더링
renderWishlist()