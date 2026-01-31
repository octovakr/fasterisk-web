export default function AboutFasterisk() {
  return (
    <div className="relative h-screen bg-[#f1f1f1] flex flex-col justify-between">
      <div className="pt-[60px] pb-5 px-4 static">
        <div className="flex items-center mb-4">
          <div className="font-gothic font-bold text-[30px] text-black mr-2.5">패스터리스크</div>
          <a href="https://www.instagram.com/flllllllllllk" className="hover:opacity-80">
            <img src="/instagram-icon-white.png" alt="Instagram" className="h-4 mr-2.5 mt-0.5 invert" />
          </a>
          <a href="mailto:letyourselfriskfaster@gmail.com" className="hover:opacity-80">
            <img src="/email-icon.png" alt="Email" className="h-4 mr-2.5 mt-0.5 invert" />
          </a>
        </div>
        <div className="font-gothic font-bold text-[13px] w-full text-black leading-4">
          패스터리스크는 2024년에 설립된 행위예술 그룹으로,
          창의성을 최우선시하며 위트 있는 접근으로 다채로운 예술을 선보입니다.<br /><br />
          일상에 지루함을 느끼나요? 세상을 색다르게 바라보고자 하는 마음이 가슴 속 깊은 곳에 자리잡고 있지는 않나요?
          만약 그렇다면 패스터리스크의 행보에 주목하세요. 우리는 '일상 속 특별한 즐거움'의 가능성을 대담히 제안하고자 합니다.<br /><br />
          창의력 넘치는 장난꾸러기 어린이의 시선으로 세상을 바라보는 패스터리스크의 여정에 참여해 보세요.
        </div>
      </div>
      <div className="h-screen overflow-hidden flex justify-center relative">
        <img src="/aboutus/profile/fasterisk1.png" alt="FASTERISK" className="h-full object-cover -translate-x-[7px] min-w-max" />
      </div>
    </div>
  )
}
