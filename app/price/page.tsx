
export default function Price() {
  return (
    <main className="min-h-screen bg-white text-black px-6 py-16 md:py-24">

      <div className="max-w-lg mx-auto">

        {/* 상단 영문 타이틀 */}
        <div className="flex items-center justify-center gap-5 mb-12">
          <div className="w-12 border-t border-gray-400"></div>

          <p
            className="text-xs tracking-[0.35em]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            PRICE
          </p>

          <div className="w-12 border-t border-gray-400"></div>
        </div>

        {/* 기본 촬영 가격 */}
        <div className="text-center pb-14">

          <p
            className="text-lg md:text-xl tracking-[0.12em] text-gray-600"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Graduation Snap
          </p>

          <p
            className="mt-5 text-6xl md:text-7xl font-normal tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            180,000
          </p>

          <p className="mt-3 text-xs tracking-[0.2em] text-gray-500">
            KRW · 1 PERSON
          </p>

          <p className="mt-8 text-sm md:text-base tracking-wide">
            1인 기준 · 1시간 40분 촬영
          </p>

        </div>

        {/* 추가 옵션 영역 */}
        <div className="border-y border-black">

          <p
            className="pt-7 pb-2 text-[10px] md:text-xs tracking-[0.25em] text-gray-500"
            style={{ fontFamily: "Georgia, serif" }}
          >
            ADDITIONAL OPTIONS
          </p>

          {/* 시간 추가 */}
          <div className="py-8 border-b border-gray-200">

            <div className="flex items-start justify-between gap-4">

              <div>
                <p
                  className="text-[10px] tracking-[0.15em] text-gray-500"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  01 / EXTRA TIME
                </p>

                <p className="mt-3 text-lg font-medium">
                  시간 추가
                </p>
              </div>

              <div className="text-right shrink-0">
                <p
                  className="text-3xl md:text-4xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  30,000
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  KRW / 30분
                </p>
              </div>

            </div>

            <p className="mt-4 text-xs md:text-sm text-gray-500 leading-relaxed">
              최대 1시간 추가 가능 (총 2시간 40분)
            </p>

          </div>

          {/* 인원 추가 */}
          <div className="py-8">

            <div className="flex items-start justify-between gap-4">

              <div>
                <p
                  className="text-[10px] tracking-[0.15em] text-gray-500"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  02 / EXTRA PERSON
                </p>

                <p className="mt-3 text-lg font-medium">
                  인원 추가
                </p>
              </div>

              <div className="text-right shrink-0">
                <p
                  className="text-3xl md:text-4xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  50,000
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  KRW / 1명
                </p>
              </div>

            </div>

            <p className="mt-4 text-xs md:text-sm text-gray-500 leading-relaxed">
              최대 3명 추가 가능 (총 4명)
            </p>

          </div>

        </div>

        {/* 하단 브랜드명 */}
        <p
          className="mt-12 text-center text-2xl tracking-wide"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Izolde snap
        </p>

      </div>
    </main>
  );
}
