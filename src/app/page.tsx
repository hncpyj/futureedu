import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  const techFields = [
    { label: '메타버스', link: 'https://maplestoryworlds.nexon.com/ko/play/10f8964ee6834873a416081c7a5271fa/' },
    { label: '인공지능', link: null },
    { label: 'LLM', link: null },
    { label: '로보틱스', link: null },
    { label: '모빌리티', link: null },
    { label: 'IoT', link: null },
  ]

  const marsImages = [
    { src: '/images/mars-terraform-1.avif', alt: '화성 테라포밍 체험 1' },
    { src: '/images/mars-terraform-2.avif', alt: '화성 테라포밍 체험 2' },
    { src: '/images/mars-terraform-3.avif', alt: '화성 테라포밍 체험 3' },
    { src: '/images/mars-terraform-4.avif', alt: '화성 테라포밍 체험 4' },
  ]

  const spaceImages = [
    { src: '/images/space-explorer-1.avif', alt: '우주 탐사 체험 1' },
    { src: '/images/space-explorer-2.avif', alt: '우주 탐사 체험 2' },
    { src: '/images/space-explorer-3.avif', alt: '우주 탐사 체험 3' },
    { src: '/images/space-explorer-4.avif', alt: '우주 탐사 체험 4' },
  ]

  return (
    <>
      {/* ─── 히어로 섹션 ─── */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* 배경 그라디언트 */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d2b] via-[#080818] to-[#150820]" />
        {/* 별빛 효과 */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #3d56a6 0%, transparent 40%),
                              radial-gradient(circle at 80% 20%, #b15ea5 0%, transparent 35%),
                              radial-gradient(circle at 60% 80%, #45bd9e 0%, transparent 30%)`,
          }}
        />

        {/* 콘텐츠 */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 text-sm text-[#45bd9e] border border-[#45bd9e]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#45bd9e] animate-pulse" />
            창의융합형 미래인재 양성
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6">
            <span className="bg-gradient-to-r from-[#3d56a6] via-[#b15ea5] to-[#45bd9e] bg-clip-text text-transparent">
              강남미래교육센터
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-10">
            아동과 청소년이 4차 산업혁명 시대의 미래기술을<br className="hidden sm:block" />
            이해하고 활용할 수 있는 체험형 교육 공간입니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/programs"
              className="px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-[#3d56a6] to-[#b15ea5] hover:opacity-90 transition-opacity"
            >
              프로그램 보기
            </Link>
            <Link
              href="/participate"
              className="px-8 py-3 rounded-full font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              오시는 길
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 화성 테라포밍 섹션 ─── */}
      <section className="py-20 px-4 bg-[#08080f]">
        <div className="max-w-6xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="mb-10">
            <span className="text-[#45bd9e] text-sm font-medium tracking-widest uppercase mb-3 block">
              Space Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              제2의 지구를 찾아 떠나는<br />
              <span className="bg-gradient-to-r from-[#3d56a6] to-[#b15ea5] bg-clip-text text-transparent">
                화성 테라포밍
              </span>
            </h2>
          </div>

          {/* 이미지 그리드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {marsImages.map((img, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 우주 탐사 프로그램 섹션 ─── */}
      <section className="py-20 px-4 bg-[#080818]">
        <div className="max-w-6xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="mb-10">
            <span className="text-[#b15ea5] text-sm font-medium tracking-widest uppercase mb-3 block">
              Monthly Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              교육 프로그램부터 미래 우주 체험까지!
            </h2>
            <p className="text-white/60 text-lg">신규 월간 프로그램 운영</p>
          </div>

          {/* 이미지 그리드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {spaceImages.map((img, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#b15ea5]/50 text-[#b15ea5] hover:bg-[#b15ea5]/10 transition-colors text-sm font-medium"
            >
              전체 프로그램 보기
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 기술 체험 분야 섹션 ─── */}
      <section className="py-20 px-4 bg-[#06060d]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              최신 미래기술을 체험해 보세요.
            </h2>
            <p className="text-white/50 text-base">
              강남미래교육센터에서 경험할 수 있는 6가지 기술 분야
            </p>
          </div>

          {/* 기술 태그 */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {techFields.map((tech) =>
              tech.link ? (
                <a
                  key={tech.label}
                  href={tech.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full font-semibold text-sm border-2 border-[#45bd9e] text-[#45bd9e] hover:bg-[#45bd9e] hover:text-[#080818] transition-all duration-200"
                >
                  {tech.label} ↗
                </a>
              ) : (
                <span
                  key={tech.label}
                  className="px-6 py-3 rounded-full font-semibold text-sm border border-white/20 text-white/70 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all cursor-default"
                >
                  {tech.label}
                </span>
              )
            )}
          </div>

          {/* 메이플스토리 메타버스 CTA */}
          <div className="text-center">
            <a
              href="https://maplestoryworlds.nexon.com/ko/play/10f8964ee6834873a416081c7a5271fa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#3d56a6] to-[#b15ea5] hover:opacity-90 transition-opacity font-semibold text-white"
            >
              <span>🗺️</span>
              메이플스토리 메타버스 체험하기
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
