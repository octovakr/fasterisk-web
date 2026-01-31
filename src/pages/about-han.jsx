export default function AboutHan() {
  return (
    <div className="relative min-h-screen">
      <div className="h-screen overflow-hidden flex justify-center relative">
        <img src="/aboutus/profile/han1.jpeg" alt="한지민" className="h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-0 max-w-full py-6 px-4">
        <div className="flex items-center mb-4">
          <div className="font-gothic font-bold text-[30px] text-white mr-2.5">한지민</div>
          <a href="https://www.instagram.com/ms.heich" className="hover:opacity-80">
            <img src="/instagram-icon-white.png" alt="Instagram" className="h-4 mr-2.5 mt-0.5" />
          </a>
          <a href="mailto:missheich@gmail.com" className="hover:opacity-80">
            <img src="/email-icon.png" alt="Email" className="h-4 mr-2.5 mt-0.5" />
          </a>
        </div>
        <div className="font-gothic font-bold text-[13px] w-full text-white">
          FASTERISK에서 디자인을 담당한다.
          특기는 몰입하기, 의미 부여하기, 표현하기.
          표현의 방식은 패션이 될 수도, 그림이 될 수도,
          글이 될 수도, 어쩌면 그 모든 것의 집합체가 될 수도.
          그녀의 근거 있는 자신감이 FASTERISK라는 날개를 달았으니,
          기대를 걸어볼 만도 하다.
        </div>
      </div>
    </div>
  )
}
