
export default function FAQPage() {
  const faqs = [
    {
      number: "01",
      english: "GRADUATION ATTIRE",
      title: "학위복 및 학사모",
      description:
        "학위복과 학사모는 직접 대여해 주셔야 합니다.\n춘추사 등 사설 업체에서 대여 가능합니다.",
    },
    {
      number: "02",
      english: "SOCIAL MEDIA",
      title: "SNS 업로드",
      description:
        "촬영 사진의 SNS 업로드 동의는 선택 사항입니다.\n그치만 허락해 주시면 너무나 감사합니다..",
    },
    {
      number: "03",
      english: "LOCATION",
      title: "촬영 장소",
      description:
        "마음에 드는 촬영 장소를 미리 정해 오시는 것을 권장합니다.\n별도로 정하지 않으신 경우 작가가 선정합니다.",
    },
    {
      number: "04",
      english: "CANCELLATION & REFUND",
      title: "취소 및 환불",
      description:
        "일반 환불은 촬영일 2주 전까지 요청해 주세요.\n당일 변심 및 결과물에 대한 단순 불만족을 사유로 한 환불은 불가합니다.",
    },
    {
      number: "05",
      english: "WEATHER",
      title: "우천 시 촬영",
      description:
        "비가 심하게 내릴 경우 상호 조율 후 촬영 일정을 연기합니다.\n날씨로 인한 일정 변경에는 추가금이 발생하지 않습니다.",
    },
    {
      number: "06",
      english: "RETOUCHING",
      title: "사진 보정",
      description:
        "사진 본연의 자연스러운 아름다움을 위해 과도한 보정은 진행하지 않습니다.",
    },
    {
      number: "07",
      english: "FILE STORAGE",
      title: "사진 보관",
      description:
        "사진 전달 후 모든 파일은 삭제됩니다.\n컴퓨터에 미리 다운로드하여 보관해 주세요.",
    },
    {
      number: "08",
      english: "PUNCTUALITY",
      title: "촬영 시간 준수",
      description:
        "당일 약속 시간으로부터 15분 이상 지각 시 촬영은 자동 취소되며 환불은 불가합니다.",
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "스냅 예약",
      description:
        "이졸드 홈페이지에서 촬영을 예약합니다.",
    },
    {
      number: "02",
      title: "촬영 안내 및 조율",
      description:
        "작가가 예약 내용을 확인한 후 개별 연락을 통해 입금 및 촬영 날짜를 조율합니다.",
    },
    {
      number: "03",
      title: "촬영 진행",
      description:
        "약속된 일정에 맞춰 촬영을 진행합니다.",
    },
    {
      number: "04",
      title: "사진 전달 (프리셋 적용본)",
      description:
        "프리셋(색감·분위기·필터)이 적용된 사진 약 500장을 전달합니다.",
      period: "촬영 후 3일 이내",
    },
    {
      number: "05",
      title: "후보정 사진 셀렉",
      description:
        "전달받은 500장 중 후보정할 사진 7장을 선택합니다.",
      period: "원본 전달 후 2주 이내",
    },
    {
      number: "06",
      title: "최종본 전달",
      description:
        "선택된 7장의 보정 작업을 완료하여 최종본을 전달합니다.",
      period: "셀렉 후 3개월 이내",
    },
  ];

  const serif = {
    fontFamily: "Georgia, 'Times New Roman', serif",
  };

  return (
    <main className="min-h-screen bg-white text-black px-6 py-16 md:py-24">

      <div className="max-w-2xl mx-auto">

        {/* FAQ 상단 타이틀 */}
        <header className="text-center mb-14 md:mb-20">

          <div className="flex items-center justify-center gap-5 mb-8">
            <div className="w-12 border-t border-gray-400" />

            <p
              className="text-xs tracking-[0.35em]"
              style={serif}
            >
              FAQ
            </p>

            <div className="w-12 border-t border-gray-400" />
          </div>

          <h1
            className="text-3xl md:text-5xl font-normal"
            style={serif}
          >
            Before Your Session
          </h1>

          <p className="mt-5 text-sm text-gray-500 tracking-wide">
            촬영 전, 꼭 확인해 주세요.
          </p>

        </header>

        {/* FAQ 목록 */}
        <section className="border-y border-black">

          {faqs.map((faq, index) => (
            <article
              key={faq.number}
              className={`flex items-start gap-5 md:gap-9 py-8 md:py-10 ${
                index !== faqs.length - 1
                  ? "border-b border-gray-200"
                  : ""
              }`}
            >

              {/* 넘버링 */}
              <div
                className="w-10 md:w-14 shrink-0 text-3xl md:text-4xl font-normal"
                style={serif}
              >
                {faq.number}
              </div>

              {/* FAQ 내용 */}
              <div className="flex-1 min-w-0">

                <p
                  className="text-[10px] md:text-xs tracking-[0.18em] text-gray-500"
                  style={serif}
                >
                  {faq.english}
                </p>

                <h2 className="mt-3 text-lg md:text-xl font-medium">
                  {faq.title}
                </h2>

                <p className="mt-4 text-sm md:text-base text-gray-600 leading-[1.9] whitespace-pre-line break-keep">
                  {faq.description}
                </p>

              </div>

            </article>
          ))}

        </section>

        {/* 워크플로우 타이틀 */}
        <section className="mt-24 md:mt-32">

          <header className="text-center mb-14 md:mb-20">

            <div className="flex items-center justify-center gap-5 mb-8">

              <div className="w-12 border-t border-gray-400" />

              <p
                className="text-xs tracking-[0.35em]"
                style={serif}
              >
                WORKFLOW
              </p>

              <div className="w-12 border-t border-gray-400" />

            </div>

            <h2 className="text-2xl md:text-4xl font-normal tracking-wide">
              촬영 진행 순서
            </h2>

            <p className="mt-5 text-sm text-gray-500 tracking-wide">
              예약부터 최종 사진 전달까지
            </p>

          </header>

          {/* 워크플로우 타임라인 */}
          <ol>

            {workflow.map((step, index) => (
              <li
                key={step.number}
                className="relative flex items-start gap-5 md:gap-8"
              >

                {/* 세로 연결선 */}
                {index !== workflow.length - 1 && (
                  <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gray-300" />
                )}

                {/* 원형 넘버링 */}
                <div
                  className="relative z-10 w-10 h-10 shrink-0 rounded-full border border-black bg-white flex items-center justify-center text-sm"
                  style={serif}
                >
                  {step.number}
                </div>

                {/* 단계별 내용 */}
                <div className="flex-1 min-w-0 pb-10 md:pb-12">

                  <h3 className="text-lg md:text-xl font-medium pt-1">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm md:text-base text-gray-600 leading-[1.9] break-keep">
                    {step.description}
                  </p>

                  {step.period && (
                    <p className="mt-3 text-xs md:text-sm text-gray-500">
                      — {step.period}
                    </p>
                  )}

                </div>

              </li>
            ))}

          </ol>

        </section>

        {/* 하단 브랜드명 */}
        <footer className="border-t border-black mt-8 pt-12 pb-4 text-center">

          <p
            className="text-2xl tracking-wide"
            style={serif}
          >
            Izolde snap
          </p>

        </footer>

      </div>

    </main>
  );
}
