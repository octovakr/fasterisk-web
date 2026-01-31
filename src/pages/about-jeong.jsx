export default function AboutJeong() {
  return (
    <div className="relative min-h-screen">
      <div className="h-screen overflow-hidden flex justify-center relative">
        <img src="/aboutus/profile/jeong1.jpeg" alt="정찬휘" className="h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-0 max-w-full py-6 px-4">
        <div className="flex items-center mb-4">
          <div className="font-gothic font-bold text-[30px] text-white mr-2.5">정찬휘</div>
          <a href="https://www.instagram.com/jeongchanhwee" className="hover:opacity-80">
            <img src="/instagram-icon-white.png" alt="Instagram" className="h-4 mr-2.5 mt-0.5" />
          </a>
          <a href="mailto:jeongchanhwi07@gmail.com" className="hover:opacity-80">
            <img src="/email-icon.png" alt="Email" className="h-4 mr-2.5 mt-0.5" />
          </a>
        </div>
        <div className="font-gothic font-bold text-[13px] w-full text-white">
          FASTERISK의 기획 담당자이다.
          자유분방한 영혼의 소유자이며 특이한 취향을 가지고 있다.
          다양한 도전을 하던 도중 목표가 같은 친구들을 모아 팀을 꾸렸다.
          최근 행위 예술에 흥미가 생겼다.
          정찬휘의 유쾌하고 흥미로운 도전을 지켜보길.
        </div>
      </div>
    </div>
  )
}
