
export default function About() {
  const serif = {
    fontFamily: "Georgia, 'Times New Roman', serif",
  };

  return (
    <main className="min-h-screen bg-white text-black px-6 py-16 md:py-24">

      <div className="max-w-3xl mx-auto">

        {/* 상단 타이틀 */}
        <header className="text-center mb-12 md:mb-16">

          <div className="flex items-center justify-center gap-5 mb-8">

            <div className="w-12 border-t border-gray-400" />

            <p
              className="text-xs tracking-[0.35em]"
              style={serif}
            >
              ABOUT
            </p>

            <div className="w-12 border-t border-gray-400" />

          </div>

          <h1
            className="text-5xl md:text-7xl font-normal tracking-wide"
            style={serif}
          >
            Izolde snap
          </h1>

          <p
            className="mt-6 text-[10px] md:text-xs tracking-[0.2em] text-gray-500"
            style={serif}
          >
            SEOUL · GRADUATION PHOTOGRAPHY
          </p>

        </header>

        {/* 상단 사진 2개 */}
        <div className="grid grid-cols-2 gap-3 md:gap-6">

          <img
            src="/about1.jpg"
            alt="이졸드 스냅 사진 1"
            className="w-full aspect-[3/4] object-cover"
          />

          <img
            src="/about2.jpg"
            alt="이졸드 스냅 사진 2"
            className="w-full aspect-[3/4] object-cover"
          />

        </div>

        {/* 작가 소개 */}
        <section className="mt-16 md:mt-24 text-center">

          <p
            className="text-[10px] md:text-xs tracking-[0.25em] text-gray-500"
            style={serif}
          >
            01 / THE PHOTOGRAPHER
          </p>

          <h2 className="mt-7 text-2xl md:text-3xl font-normal tracking-wide">
            안녕하세요, 이졸드입니다.
          </h2>

          <div className="mt-8 text-sm md:text-base leading-[2.1] break-keep">

            <p>
              서울을 기반으로 졸업스냅을 촬영하는 여성작가입니다.
            </p>

            <p className="mt-5 text-gray-500">
              수험 비용을 마련하고자 시작한 사진에 매료되어
              <br/> <br className="hidden md:block" />
              지금도 주말마다 스냅을 촬영합니다.
            </p>

          </div>

          {/* 세로 장식선 */}
          <div className="w-px h-12 md:h-16 bg-gray-300 mx-auto my-10 md:my-14" />

          {/* 브랜드 메시지 */}
          <div className="break-keep">

            <p className="text-xl md:text-3xl font-normal leading-relaxed tracking-wide">
              다시 돌아오지 않을,
              <br />
              당신의 캠퍼스에서의 시간.
            </p>

            <p className="mt-7 text-sm md:text-base text-gray-600 leading-loose">
              오래도록 간직하고 싶은 사진을 선물하겠습니다.
            </p>

          </div>

        </section>

        {/* 구분선 */}
        <div className="mt-20 md:mt-28 border-t border-black" />

        {/* 촬영 장비 섹션 */}
        <section className="mt-16 md:mt-20">

          <header className="text-center mb-10 md:mb-14">

            <p
              className="text-[10px] md:text-xs tracking-[0.25em] text-gray-500"
              style={serif}
            >
              02 / EQUIPMENT
            </p>

            <h2
              className="mt-6 text-3xl md:text-5xl font-normal"
              style={serif}
            >
              Behind the Lens
            </h2>

            <p className="mt-5 text-sm text-gray-500 tracking-wide">
              촬영 장비
            </p>

          </header>

          {/* 촬영 장비 사진 2개 */}
          <div className="grid grid-cols-2 gap-3 md:gap-6">

            <img
              src="/camera1.jpg"
              alt="촬영 장비 1"
              className="w-full aspect-[3/4] object-cover"
            />

            <img
              src="/camera2.jpg"
              alt="촬영 장비 2"
              className="w-full aspect-[3/4] object-cover"
            />

          </div>

          {/* 장비 스펙 테이블 */}
          <div className="mt-10 md:mt-14 border-y border-black">

            {/* 카메라 바디 */}
            <div className="flex items-center justify-between gap-4 py-6 md:py-8 border-b border-gray-200">

              <div>
                <p
                  className="text-[10px] md:text-xs tracking-[0.2em] text-gray-500"
                  style={serif}
                >
                  CAMERA BODY
                </p>

                <p
                  className="mt-3 text-xl md:text-3xl"
                  style={serif}
                >
                  SONY α7 IV
                </p>
              </div>

              <p
                className="text-sm md:text-lg text-gray-500 shrink-0"
                style={serif}
              >
                33.0 MP
              </p>

            </div>

            {/* 렌즈 */}
            <div className="flex items-center justify-between gap-4 py-6 md:py-8">

              <div>
                <p
                  className="text-[10px] md:text-xs tracking-[0.2em] text-gray-500"
                  style={serif}
                >
                  LENS
                </p>

                <p
                  className="mt-3 text-xl md:text-3xl"
                  style={serif}
                >
                  SONY FE 24–70mm
                </p>
              </div>

              <p
                className="text-sm md:text-lg text-gray-500 shrink-0"
                style={serif}
              >
                F2.8 GM
              </p>

            </div>

          </div>

          {/* 장비 설명 */}
          <div className="mt-8 md:mt-10 text-center text-sm md:text-base text-gray-600 leading-[2] break-keep space-y-5">

            <p>
              대형 인화에도 유리한 3,300만 화소의 풀프레임 센서와
              실시간 눈동자 AF를 지원하는 카메라를 사용합니다.
            </p>

            <p>
              소니의 프리미엄 렌즈 라인업인 G Master 렌즈가 졸업스냅에 최적화된 초점거리로 촬영합니다. 
            </p>

          </div>

        </section>

        {/* 하단 브랜드 서명 */}
        <footer className="mt-20 md:mt-28 border-t border-black pt-12 md:pt-16 pb-4 text-center">

          <p
            className="text-sm md:text-base italic text-gray-500"
            style={serif}
          >
            For the moments worth keeping.
          </p>

          <p
            className="mt-5 text-2xl md:text-3xl tracking-wide"
            style={serif}
          >
            Izolde snap
          </p>

        </footer>

      </div>

    </main>
  );
}
