import { useState } from 'react'

const F_AGE = [
  155, 190, 225, 190, 155, 173, 227, 226, 225, 224, 223, 222, 194, 205, 216,
  227, 229, 231, 233, 120, 134, 148, 162, 176, 190, 204, 218, 214, 210, 206,
  202, 209, 216, 223, 170, 190, 210, 230, 228, 226, 224, 120, 155, 190, 225,
  190, 155, 232, 216, 200, 184, 168, 152, 136, 205, 212, 219, 226, 233, 226,
  219, 212, 224, 225, 226, 227, 228, 229, 230, 231, 215, 199, 183, 167, 151,
  135, 172, 191, 210, 229, 210, 191, 226, 227, 228, 229, 230, 231, 232, 172,
  173, 174, 175, 176, 177, 178, 227, 226, 225, 224, 234, 236, 219, 202, 185,
  168, 151, 134, 177, 189, 201, 213, 225, 226, 227, 228, 229, 230, 231, 232,
]

function isNaturalNumber(value) {
  const number = Number(value)
  return Number.isInteger(number) && number > 0
}

export default function FasteriskanAge() {
  const [showResult, setShowResult] = useState(false)
  const [koreanAge, setKoreanAge] = useState('')
  const [resultFAge, setResultFAge] = useState(null)
  const [inputFocused, setInputFocused] = useState(false)
  const labelFloating = inputFocused || koreanAge !== ''

  const calculate = () => {
    const val = koreanAge
    if (isNaturalNumber(val) && Number(val) >= 1 && Number(val) <= 120) {
      const age = Number(val)
      setResultFAge(F_AGE[age - 1])
      setShowResult(true)
    }
  }

  const back = () => {
    setShowResult(false)
    setResultFAge(null)
  }

  return (
    <div className="bg-fage h-screen pt-[60px] w-full" id="fAgeBackground">
      <div className="w-full h-3/5 overflow-hidden relative">
        <div
          className="flex flex-nowrap absolute left-0 top-0 h-full animate-[scroll_10s_linear_infinite]"
          style={{ width: 'max-content' }}
        >
          <img src="/f-age-graph.png" alt="" className="h-full w-auto flex-shrink-0 object-cover" />
          <img src="/f-age-graph.png" alt="" className="h-full w-auto flex-shrink-0 object-cover" />
        </div>
      </div>

      {!showResult ? (
        <div className="h-2/5 text-center text-white text-base flex flex-col justify-center">
          <div className="font-gothic font-black">당신의 한국 나이를 입력하세요</div>
          <div className="font-anek mb-4" style={{ fontStretch: 'expanded' }}>ENTER YOUR KOREAN AGE</div>
          <div className="flex items-center justify-center">
            <div className="relative w-[190px] mr-2.5">
              <input
                type="number"
                min={1}
                max={120}
                value={koreanAge}
                onChange={(e) => setKoreanAge(e.target.value)}
                onFocus={() => setInputFocused(true)}
                onBlur={() => setInputFocused(false)}
                placeholder=" "
                className="w-full py-2.5 pb-0.5 text-lg border-0 border-b-2 border-white bg-transparent outline-none text-white font-anek focus:border-white"
                style={{ fontStretch: 'expanded' }}
              />
              <label className={`absolute left-0 text-white pointer-events-none transition-all duration-300 font-anek ${labelFloating ? '-top-5 text-[10px]' : 'top-2.5 text-[15px]'}`} style={{ fontStretch: 'expanded' }}>
                KOREAN AGE (1-120)
              </label>
            </div>
            <button
              type="button"
              onClick={calculate}
              className="inline-flex justify-center items-center font-gothic font-bold bg-white text-fage rounded-full relative w-12 h-12 cursor-pointer hover:opacity-90"
            >
              <span className="absolute w-[46px] h-[46px] bg-fage rounded-full top-0.5 left-0.5" />
              <span className="absolute w-11 h-11 bg-white rounded-full top-0.5 left-0.5 flex items-center justify-center">계산</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="h-2/5 font-anek py-5 px-8 flex flex-col items-center justify-center" style={{ fontStretch: 'expanded' }}>
          <div className="w-full flex justify-between text-white font-anek text-[15px]">
            <span>YOUR KOREAN AGE</span>
            <span>{koreanAge}</span>
          </div>
          <div className="w-full flex justify-between text-fage-yellow font-anek text-[15px] mb-6">
            <span>YOUR FASTERISKAN AGE</span>
            <span>{resultFAge}</span>
          </div>
          <div className="w-full text-center">
            <button
              type="button"
              onClick={back}
              className="inline-flex justify-center items-center font-gothic font-bold bg-white text-fage rounded-full relative w-12 h-12 cursor-pointer hover:opacity-90"
            >
              <span className="absolute w-[46px] h-[46px] bg-fage rounded-full top-0.5 left-0.5" />
              <span className="absolute w-11 h-11 bg-white rounded-full top-0.5 left-0.5 flex items-center justify-center">뒤로</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
