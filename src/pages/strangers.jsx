import { useState } from 'react'

const images = ['/strangers/jeong.jpg', '/strangers/lee.jpg', '/strangers/han.jpg', '/strangers/cho.jpg']

const texts = [
  <>정찬휘 휘찬정<br />정찬정 휘찬휘<br /><br />JEONG CHAN HWEE HWEE CHAN JEONG<br />JEONG CHAN JEONG HWEE CHAN HWEE</>,
  <>이태희 희태이<br />이태이 희태희<br /><br />LEE TAE HEE HEE TAE LEE<br />LEE TAE LEE HEE TAE HEE</>,
  <>한지민 민지한<br />한지한 민지민<br /><br />HAN JI MIN MIN JI HAN<br />HAN JI HAN MIN JI MIN</>,
  <>조정우 우정조<br />조정조 우정우<br /><br />CHO JEONG WOO WOO JEONG CHO<br />CHO JEONG CHO WOO JEONG WOO</>,
]

export default function Strangers() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [opacity, setOpacity] = useState(1)

  const changeContent = () => {
    setOpacity(0)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
      setOpacity(1)
    }, 300)
  }

  return (
    <div className="pt-[50px] px-2.5 pb-10 font-gothic font-bold text-[13px]">
      <div className="min-h-screen flex flex-col justify-center">
        <div className="flex justify-center">
          <img
            src={images[currentIndex]}
            alt="Stranger"
            className="h-full w-[300px] transition-opacity duration-[400ms] ease-[ease]"
            style={{ opacity }}
          />
        </div>
        <div
          className="text-center py-3 pt-3 pb-12 font-extrabold transition-opacity duration-[400ms] ease-[ease]"
          style={{ opacity }}
        >
          {texts[currentIndex]}
        </div>
        <div className="py-1.5 text-[15px] font-anek font-extrabold flex flex-col items-center justify-center" style={{ fontStretch: 'expanded' }}>
          <button type="button" onClick={changeContent} className="cursor-pointer bg-transparent border-none p-0">
            <img src="/strangers/button.jpg" alt="TOUCH" className="w-[50px] hover:cursor-pointer" />
          </button>
          <p className="m-0 relative -bottom-2">TOUCH</p>
        </div>
      </div>
      <div className="pt-5">
        후면 카메라로 사진 찍히는 게 두려운가요? 혹시 '후면 카메라 공포증'을 가지고 있는 건 아닐까요.<br /><br />
        하지만 걱정 마세요. 세상이 알고 있는 당신은 거울 속 당신과 다릅니다.
        별 수 있겠어요? 당신에게 거울 속 모습이 익숙한 것처럼, 세상이 보는 당신도 세상에게 익숙합니다.
        어색했던 이유는 낯섦에 있었던 것이지요.<br /><br />
        우린 모두 비대칭성을 안고 살아갑니다.
        그러니 더는 두려워하지 마세요.
        후면 카메라에 찍힌 당신도 당신이니까요.
      </div>
    </div>
  )
}
