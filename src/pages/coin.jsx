import { useState, useRef, useCallback } from 'react'

const VISIBLE = { STAR: 'star', F: 'f', STAR_STAR_VID: 'starStarVid', STAR_F_VID: 'starFVid', F_STAR_VID: 'fStarVid', F_F_VID: 'ffVid' }

export default function Coin() {
  const [visible, setVisible] = useState(VISIBLE.STAR)
  const [disabled, setDisabled] = useState(false)
  const starFVidRef = useRef(null)
  const starStarVidRef = useRef(null)
  const fStarVidRef = useRef(null)
  const ffVidRef = useRef(null)

  const switchMedia = useCallback(() => {
    if (disabled) return
    setDisabled(true)
    const r = Math.random()

    if (visible === VISIBLE.STAR) {
      if (r < 0.5) {
        setVisible(VISIBLE.STAR_STAR_VID)
        setTimeout(() => starStarVidRef.current?.play(), 0)
      } else {
        setVisible(VISIBLE.STAR_F_VID)
        setTimeout(() => starFVidRef.current?.play(), 0)
      }
    } else {
      if (r < 0.5) {
        setVisible(VISIBLE.F_F_VID)
        setTimeout(() => ffVidRef.current?.play(), 0)
      } else {
        setVisible(VISIBLE.F_STAR_VID)
        setTimeout(() => fStarVidRef.current?.play(), 0)
      }
    }
  }, [visible, disabled])

  const onStarStarEnded = useCallback(() => {
    setVisible(VISIBLE.STAR)
    setDisabled(false)
  }, [])
  const onStarFEnded = useCallback(() => {
    setVisible(VISIBLE.F)
    setDisabled(false)
  }, [])
  const onFFEnded = useCallback(() => {
    setVisible(VISIBLE.F)
    setDisabled(false)
  }, [])
  const onFStarEnded = useCallback(() => {
    setVisible(VISIBLE.STAR)
    setDisabled(false)
  }, [])

  return (
    <div className="pt-[50px] relative min-h-screen">
      <div className="flex justify-center items-center h-[calc(100vh-120px)] relative overflow-hidden">
        <img src="/coin/star.jpg" alt="Star" className={`max-h-full ${visible === VISIBLE.STAR ? 'block' : 'hidden'}`} />
        <img src="/coin/F.jpg" alt="F" className={`max-h-full ${visible === VISIBLE.F ? 'block' : 'hidden'}`} />
        <video ref={starFVidRef} src="/coin/starF.mov" playsInline className={`max-h-full ${visible === VISIBLE.STAR_F_VID ? 'block' : 'hidden'}`} onEnded={onStarFEnded} />
        <video ref={starStarVidRef} src="/coin/starstar.mov" playsInline className={`max-h-full ${visible === VISIBLE.STAR_STAR_VID ? 'block' : 'hidden'}`} onEnded={onStarStarEnded} />
        <video ref={fStarVidRef} src="/coin/Fstar.mov" playsInline className={`max-h-full ${visible === VISIBLE.F_STAR_VID ? 'block' : 'hidden'}`} onEnded={onFStarEnded} />
        <video ref={ffVidRef} src="/coin/FF.mov" playsInline className={`max-h-full ${visible === VISIBLE.F_F_VID ? 'block' : 'hidden'}`} onEnded={onFFEnded} />
        <button
          type="button"
          onClick={switchMedia}
          disabled={disabled}
          className="absolute left-1/2 top-[93.3%] -translate-x-1/2 -translate-y-1/2 w-1/5 h-[7.5%] cursor-pointer bg-transparent border-none p-0 disabled:pointer-events-none"
          aria-label="Flip coin"
        />
      </div>
      <div className="h-[70px] w-full grid grid-cols-2 px-5 mb-2">
        <div className="font-anek text-[15px] flex items-center justify-center text-center w-full" style={{ fontStretch: 'expanded' }}>
          F - DO IT
        </div>
        <div className="font-anek text-[15px] flex items-center justify-center text-center w-full" style={{ fontStretch: 'expanded' }}>
          <span className="font-hanna">*</span>&nbsp;- DONT DO IT
        </div>
      </div>
      <div className="font-anek text-center py-[130px] px-3 pb-[50px] text-[23px]" style={{ fontStretch: 'expanded' }}>
        FIX YOUR COMPLEX,<br />
        MAKE YOUR OWN DECISION.
      </div>
      <div className="font-gothic font-black text-[17px] py-20 px-3 text-center">
        정보 과잉의 시대.<br /><br />
        선택지가 날마다 다양해지는 현대인들에게,
        '결정(decision)'의 어려움은 하나의 콤플렉스가 되기도 합니다.<br /><br />
        결정의 부담을 덜어주는 <span className="font-anek" style={{ fontStretch: 'expanded' }}>FASTERISK COIN</span> 을 활용해 보세요.<br /><br />
        고민이 드는 순간에,<br />
        "F" 또는 "<span className="font-hanna">*</span>"의 단순함으로 해결하세요.
      </div>
    </div>
  )
}
