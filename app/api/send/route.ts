import nodemailer from "nodemailer"

export const runtime = "nodejs"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()

    const name = formData.get("name") as string
    const phone = formData.get("location") as string
    const university = formData.get("phone") as string
    const email = formData.get("email") as string
    const schedule = formData.get("schedule") as string
    const consent = formData.get("consent") as string
    const extraPeople = formData.get("extraPeople") as string
    const extraTime = formData.get("extraTime") as string
    const correction = formData.get("correction") as string
    const instagram = formData.get("instagram") as string

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "📸 새로운 예약 신청",
      text: `
📌 새로운 예약이 들어왔습니다.

이름: ${name}
전화번호: ${phone}
대학교: ${university}
사진 받을 이메일: ${email}
인스타그램: ${instagram}

원하는 시간/요일: ${schedule}
FAQ 숙지 및 동의 여부: ${consent}

인원 추가 여부: ${extraPeople}
시간 추가 여부: ${extraTime}
원하는 보정: ${correction}
      `,
    })

    return Response.json({ success: true })
  } catch (error) {
    console.error(error)
    return Response.json({ success: false }, { status: 500 })
  }
}