import Link from 'next/link'

export default function Footer() {
  const navItems = [
    { href: '/', label: '소개' },
    { href: '/participate', label: '오시는 길' },
    { href: '/programs', label: '프로그램' },
    { href: '/login', label: '로그인' },
  ]

  return (
    <footer className="bg-[#06060f] border-t border-white/10 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 네비게이션 */}
        <nav className="flex flex-wrap gap-6 mb-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 기관 정보 */}
        <div className="text-xs text-white/40 space-y-1">
          <p className="font-semibold text-white/60 text-sm mb-2">강남미래교육센터</p>
          <p>사업자등록번호: 120-83-00097</p>
          <p>서울특별시 강남구 학동로 426</p>
          <p>센터 위치: 서울 강남구 영동대로 22, 1층</p>
          <p>전화: 02-3423-7946</p>
        </div>

        <p className="mt-6 text-xs text-white/20">
          © {new Date().getFullYear()} 강남미래교육센터. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
