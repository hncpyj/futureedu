export const metadata = {
  title: '오시는 길 | 강남미래교육센터',
}

export default function ParticipatePage() {
  return (
    <div className="min-h-screen bg-[#080818]">
      {/* 페이지 헤더 */}
      <section className="pt-16 pb-12 px-4 bg-gradient-to-b from-[#0d0d2b] to-[#080818]">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">오시는 길</h1>
          <p className="text-white/60">강남미래교육센터 위치 및 방문 안내</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 pb-20 space-y-8">

        {/* 위치 카드 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-[#45bd9e]">📍</span> 위치
          </h2>
          <div className="space-y-2 text-white/70 text-sm">
            <p>
              <span className="text-white/40 mr-2">주소</span>
              서울특별시 강남구 영동대로 22, 1층
            </p>
            <p>
              <span className="text-white/40 mr-2">교통</span>
              수인·분당선 대모산입구역에서 도보 5분
            </p>
            <p className="text-white/50 text-xs">
              일원어린이실내놀이터 앞 엘리베이터 이용
            </p>
          </div>
        </div>

        {/* 운영 시간 카드 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-[#45bd9e]">🕘</span> 운영 시간
          </h2>
          <div className="overflow-hidden rounded-xl border border-white/10">
            {[
              { day: '화요일 ~ 토요일', time: '09:00 ~ 17:00', open: true },
              { day: '월요일', time: '휴관', open: false },
              { day: '공휴일', time: '휴관', open: false },
            ].map((row) => (
              <div
                key={row.day}
                className="flex items-center justify-between px-5 py-3 border-b border-white/5 last:border-0"
              >
                <span className="text-sm text-white/80">{row.day}</span>
                <span
                  className={`text-sm font-medium ${
                    row.open ? 'text-[#45bd9e]' : 'text-white/30'
                  }`}
                >
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 연락처 카드 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-[#45bd9e]">📞</span> 연락처
          </h2>
          <a
            href="tel:02-3423-7946"
            className="text-2xl font-bold text-[#45bd9e] hover:underline"
          >
            02-3423-7946
          </a>
        </div>

        {/* 예약 안내 카드 */}
        <div className="bg-gradient-to-br from-[#3d56a6]/20 to-[#b15ea5]/20 border border-[#b15ea5]/30 rounded-2xl p-6 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-[#b15ea5]">📅</span> 예약 안내
          </h2>
          <ul className="text-sm text-white/70 space-y-2 list-none">
            <li className="flex items-start gap-2">
              <span className="text-[#b15ea5] mt-0.5">•</span>
              프로그램 예약은 <strong className="text-white">매주 화요일</strong>에 다음 주 일정이 오픈됩니다.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#b15ea5] mt-0.5">•</span>
              강남구민 대상 공공기관으로, 방문 시 주민등록등본 등 증빙서류를 지참해 주세요.
            </li>
          </ul>
        </div>

        {/* 지도 링크 */}
        <div className="flex gap-3 flex-wrap">
          <a
            href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EC%98%81%EB%8F%99%EB%8C%80%EB%A1%9C%2022"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#03C75A] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            네이버 지도
          </a>
          <a
            href="https://map.kakao.com/?q=%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EC%98%81%EB%8F%99%EB%8C%80%EB%A1%9C%2022"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FEE500] text-[#3C1E1E] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            카카오맵
          </a>
        </div>
      </div>
    </div>
  )
}
