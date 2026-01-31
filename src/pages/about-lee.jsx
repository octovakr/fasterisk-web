export default function AboutLee() {
  return (
    <div className="relative min-h-screen">
      <div className="h-screen overflow-hidden flex justify-center relative">
        <img src="/aboutus/profile/lee1.jpeg" alt="이태희" className="h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-0 max-w-full py-6 px-4">
        <div className="flex items-center mb-4">
          <div className="font-gothic font-bold text-[30px] text-white mr-2.5">이태희</div>
          <a href="https://www.instagram.com/octovakr" className="hover:opacity-80">
            <img src="/instagram-icon-white.png" alt="Instagram" className="h-4 mr-2.5 mt-0.5" />
          </a>
          <a href="mailto:taehee1616@gmail.com" className="hover:opacity-80">
            <img src="/email-icon.png" alt="Email" className="h-4 mr-2.5 mt-0.5" />
          </a>
        </div>
        <div className="font-gothic font-bold text-[13px] w-full text-white">
          FASTERISK의 개발 담당이다.
          아이디어 회의 도중 종종 흥분이 최고조에 달할 때,
          냉철한 판단으로 팀을 진정시키는 역할을 한다.
          허나 때때로 본인의 어처구니 없는 유머에 스스로 매료되어 팀을 흥분시키기도 한다.
          그의 슴슴한 매력을 느껴보자.
        </div>
      </div>
    </div>
  )
}
