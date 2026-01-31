export default function AboutCho() {
  return (
    <div className="relative min-h-screen">
      <div className="h-screen overflow-hidden flex justify-center relative">
        <img src="/aboutus/profile/cho1.jpeg" alt="조정우" className="h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-0 max-w-full py-6 px-4">
        <div className="flex items-center mb-4">
          <div className="font-gothic font-bold text-[30px] text-white mr-2.5">조정우</div>
          <a href="https://www.instagram.com/anndycho" className="hover:opacity-80">
            <img src="/instagram-icon-white.png" alt="Instagram" className="h-4 mr-2.5 mt-0.5" />
          </a>
          <a href="mailto:messi1106@naver.com" className="hover:opacity-80">
            <img src="/email-icon.png" alt="Email" className="h-4 mr-2.5 mt-0.5" />
          </a>
        </div>
        <div className="font-gothic font-bold text-[13px] w-full text-white">
          FASTERISK의 아이디어 뱅크.
          유머 감각이 뛰어나며, 다양한 표정 구사로 팀원들을 엔터테인할 수 있다.
          엉뚱하고 우스꽝스러우면서, 동시에 특별한 메세지를 가진 예술을 하고 싶어 드림팀을 꾸렸다.
          그의 별난 내적 세계를 즐겁게 구경하길 바란다.
        </div>
      </div>
    </div>
  )
}
