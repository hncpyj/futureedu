export const metadata = {
  title: '로그인 | 강남미래교육센터',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#080818] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-white mb-2">로그인</h1>
          <p className="text-white/50 text-sm">강남미래교육센터 프로그램 신청을 위해 로그인하세요.</p>
        </div>

        {/* 폼 카드 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
          {/* 이메일 */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-white/70" htmlFor="email">
              이메일
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@email.com"
              className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#45bd9e]/60 focus:ring-1 focus:ring-[#45bd9e]/30 transition-all"
            />
          </div>

          {/* 비밀번호 */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-white/70" htmlFor="password">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              placeholder="비밀번호를 입력하세요"
              className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#45bd9e]/60 focus:ring-1 focus:ring-[#45bd9e]/30 transition-all"
            />
          </div>

          {/* 로그인 버튼 */}
          <button
            type="button"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#3d56a6] to-[#b15ea5] text-white font-semibold hover:opacity-90 transition-opacity"
          >
            로그인
          </button>

          {/* 구분선 */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/30 text-xs">또는</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <p className="text-center text-sm text-white/40">
            계정이 없으신가요?{' '}
            <span className="text-[#45bd9e] cursor-pointer hover:underline">
              회원가입
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
