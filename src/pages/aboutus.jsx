import { Link } from 'react-router-dom'

const people = [
  { id: 'jeong', name: 'JEONGCHANHWEE', image: '/aboutus/jeong.jpg', link: '/about-jeong', nameClass: 'top-0.5' },
  { id: 'lee', name: 'LEETAEHEE', image: '/aboutus/lee.jpg', link: '/about-lee', nameClass: 'top-0.5' },
  { id: 'han', name: 'HANJIMIN', image: '/aboutus/han.JPG', link: '/about-han', nameClass: 'bottom-0.5' },
  { id: 'cho', name: 'CHOJEONGWOO', image: '/aboutus/cho.jpg', link: '/about-cho', nameClass: 'bottom-0.5' },
]

export default function AboutUs() {
  return (
    <div className="pt-[50px] bg-black grid grid-cols-2 grid-rows-2 h-screen relative">
      {people.map((p) => (
        <div key={p.id} className="overflow-hidden flex justify-center relative">
          <img src={p.image} alt={p.name} className="h-full object-cover" />
          <div className={`absolute text-white font-anek font-bold text-[12.5px] ${p.nameClass === 'top-0.5' ? 'top-0.5' : 'bottom-0.5'}`} style={{ fontStretch: 'expanded' }}>
            {p.name}
          </div>
        </div>
      ))}
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[140px] mt-[26px] z-[1] font-hanna m-0">
        <Link to="/about-fasterisk" className="text-white no-underline hover:text-[#ddd]">*</Link>
      </p>
      <div className="absolute pt-[50px] h-screen w-full grid grid-cols-2 grid-rows-2">
        <Link to="/about-jeong" className="block hover:bg-black hover:opacity-10" aria-label="정찬휘" />
        <Link to="/about-lee" className="block hover:bg-black hover:opacity-10" aria-label="이태희" />
        <Link to="/about-han" className="block hover:bg-black hover:opacity-10" aria-label="한지민" />
        <Link to="/about-cho" className="block hover:bg-black hover:opacity-10" aria-label="조정우" />
      </div>
    </div>
  )
}
