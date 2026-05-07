const skills = [
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'React',
  'Node.js',
  'Express.js',
  'Next.js',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'Git',
]

const education = [
  {
    school: 'Pinecone Academy',
    degree: 'Full Stack Bootcamp',
    year: 'Feb–Oct 2025',
    note: 'MERN, GraphQL, SQL, Prisma, Git',
  },
  {
    school: 'Санхүү Эдийн Засгийн ИС',
    degree: 'Программчлалын бакалавр',
    year: '2025–одоо',
    note: '',
  },
  { school: 'МУИС', degree: 'Япон судлал', year: '2023–2025', note: '' },
]

const experience = [
  {
    role: 'Hackathon — Team Lead',
    org: 'PineQuest S2',
    year: '2025',
    desc: '2 долоо хоногийн хакатонд Education 2.0 / чанартай боловсрол сэдвийн хүрээнд 5 хүний бүрэлдэхүүнтэй багийг ахлан оролцож, дижитал шийдэл хөгжүүлсэн. Төслийн зорилгод хүрч, U-Bit University вэбсайтыг бүтээсэн ',
  },
  {
    role: 'Hackathon — Team Lead',
    org: 'UB Blockchain Week',
    year: '2025',
    desc: '2 өдрийн хакатонд 2 хүний бүрэлдэхүүнтэй багаар оролцож, гар утас болон компьютерт ажилладаг 3  мини тоглоом бүхий тоглоомын багц  хөгжүүлсэн. (Air Console-ийн хувилбар)',
  },
  {
    role: 'Hackathon',
    org: 'Бүтээлийн уралдаан',
    year: '2026',
    desc: ' бие даан оролцож, 2-р байр эзэлсэнхиймэл оюун ухаан ашиглан энгийн зургаас 3D модель үүсгэж, AR технологиор бодит орчинд харах боломжтой шинэлэг платформ хөгжүүлсэн.',
  },
]

function About() {
  return (
    <section className="px-12 py-20 bg-cream">
      {/* Дээд хэсэг — зураг + bio */}
      <div className="grid items-start grid-cols-2 gap-16 mb-16">
        {/* Зүүн — зураг placeholder */}
        <div className="flex items-center justify-center text-xl tracking-widest text-white bg-blue rounded-2xl h-96 font-bebas">
          port1.jpg
        </div>

        {/* Баруун — bio + contact + languages */}
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-xl text-blue">✦</p>
            <h2 className="text-4xl font-bebas text-blue">ABOUT ME</h2>
            <p className="mt-3 leading-relaxed text-gray-700">
              Би Full-Stack Software Engineer бөгөөд хэрэглэгчдэд ойлгомжтой,
              интерактив вэб аппликейшн бүтээхэд хоболтой. AI, 3D/AR/VR
              технологи ашигласан бүтээгдэхүүнд суралцаж, хуучирсан системийг
              шинэчлэхэд дуртай.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-2 text-2xl font-bebas text-blue">CONTACT ✦</h3>
            <p className="text-sm text-gray-700">📅 Улаанбаатар, 14200</p>
            <p className="text-sm text-gray-700">📞 (+976) 9995-8980</p>
            <p className="text-sm text-gray-700">✉️ n.munkhpurev@gmail.com</p>
          </div>

          {/* Languages */}
          <div>
            <h3 className="mb-2 text-2xl font-bebas text-blue">LANGUAGES ✦</h3>
            <p className="text-sm text-gray-700">English — Intermediate</p>
            <p className="text-sm text-gray-700">
              Japanese — Studied 2023–2025
            </p>
          </div>
        </div>
      </div>

      {/* Доод хэсэг — Skills + Education + Experience */}
      <div className="grid grid-cols-2 gap-16">
        {/* Technical Skills */}
        <div>
          <h3 className="mb-4 text-2xl font-bebas text-blue">
            TECHNICAL SKILLS ✦
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-xs text-white rounded-full bg-dark font-inter"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="mb-4 text-2xl font-bebas text-blue">EDUCATION ✦</h3>
          {education.map((edu, i) => (
            <div key={i} className="flex gap-4 mb-5">
              <span className="pt-1 text-xs text-gray-400 whitespace-nowrap">
                {edu.year}
              </span>
              <div>
                <p className="text-sm font-semibold">{edu.degree}</p>
                <p className="text-xs text-gray-500">{edu.school}</p>
                {edu.note && (
                  <p className="text-xs text-gray-400">{edu.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="col-span-2">
          <h3 className="mb-4 text-2xl font-bebas text-blue">EXPERIENCE ✦</h3>
          <div className="grid grid-cols-2 gap-6">
            {experience.map((exp, i) => (
              <div key={i} className="flex gap-4 pt-4 border-t border-gray-300">
                <span className="pt-1 text-xs text-gray-400 whitespace-nowrap">
                  {exp.year}
                </span>
                <div>
                  <p className="text-sm font-semibold">{exp.role}</p>
                  <p className="mb-1 text-xs text-blue">{exp.org}</p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
