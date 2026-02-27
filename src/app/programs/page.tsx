import Link from 'next/link'

export const metadata = {
  title: '프로그램 | 강남미래교육센터',
}

const programs = [
  {
    category: '가족 프로그램',
    color: '#45bd9e',
    items: [
      {
        title: '[가족 프로그램] on! 전기 탐험대!',
        date: '3월 7일',
        time: '오전 / 오후',
        status: '신청 가능',
        statusColor: '#45bd9e',
      },
      {
        title: '[가족 프로그램] 공중부양 마법램프',
        date: '2월 28일',
        time: '오전',
        status: '마감 (대기 가능)',
        statusColor: '#b15ea5',
      },
    ],
  },
  {
    category: '방과후 프로그램 (4주 과정)',
    color: '#3d56a6',
    items: [
      { title: '마인크래프트 속 우주여행', date: '매주 진행', time: '방과후', status: '모집 중', statusColor: '#45bd9e' },
      { title: '우주 컨트롤룸과 인공위성', date: '매주 진행', time: '방과후', status: '모집 중', statusColor: '#45bd9e' },
      { title: '소행성 채굴 앱 만들기', date: '매주 진행', time: '방과후', status: '모집 중', statusColor: '#45bd9e' },
      { title: '파이썬, 데이터사이언스 입문', date: '매주 진행', time: '방과후', status: '모집 중', statusColor: '#45bd9e' },
    ],
  },
  {
    category: '주말 프로그램 (4주 과정)',
    color: '#b15ea5',
    items: [
      { title: '의료용 로봇손의 이해', date: '주말 진행', time: '오전', status: '모집 중', statusColor: '#45bd9e' },
      { title: '픽시케이드 창작 실험실', date: '주말 진행', time: '오전', status: '모집 중', statusColor: '#45bd9e' },
    ],
  },
  {
    category: '체험 프로그램 (1회차)',
    color: '#E4405F',
    items: [
      { title: '뉴포머 탐사대', date: '2월 28일 / 3월 7일', time: '오전 / 오후', status: '신청 가능', statusColor: '#45bd9e' },
      { title: '화성테라포밍 시리즈', date: '매월 진행', time: '오전 / 오후', status: '신청 가능', statusColor: '#45bd9e' },
    ],
  },
]

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-[#080818]">
      {/* 페이지 헤더 */}
      <section className="pt-16 pb-12 px-4 bg-gradient-to-b from-[#0d0d2b] to-[#080818]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">프로그램</h1>
          <p className="text-white/60">강남미래교육센터의 다양한 체험 및 교육 프로그램</p>
        </div>
      </section>

      {/* 로그인 배너 */}
      <div className="max-w-4xl mx-auto px-4 mb-6">
        <div className="bg-[#3d56a6]/20 border border-[#3d56a6]/40 rounded-xl px-5 py-4 flex items-center justify-between flex-wrap gap-3">
          <p className="text-sm text-white/80">
            프로그램 신청은 로그인 후 이용하실 수 있습니다.
          </p>
          <Link
            href="/login"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[#3d56a6] to-[#b15ea5] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            로그인
          </Link>
        </div>
      </div>

      {/* 프로그램 목록 */}
      <div className="max-w-4xl mx-auto px-4 pb-20 space-y-10">
        {programs.map((group) => (
          <div key={group.category}>
            <h2
              className="text-lg font-bold mb-4 pb-2 border-b border-white/10"
              style={{ color: group.color }}
            >
              {group.category}
            </h2>
            <div className="space-y-3">
              {group.items.map((item, i) => (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex items-center justify-between flex-wrap gap-3 hover:bg-white/8 transition-colors"
                >
                  <div>
                    <p className="text-white font-medium text-sm">{item.title}</p>
                    <p className="text-white/40 text-xs mt-1">
                      {item.date} · {item.time}
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full border"
                    style={{
                      color: item.statusColor,
                      borderColor: `${item.statusColor}50`,
                      backgroundColor: `${item.statusColor}15`,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
