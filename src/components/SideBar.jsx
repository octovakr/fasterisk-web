import { Link } from 'react-router-dom'

const menuItems = [
  { path: '/sinchon-youth', label: '신촌의 젊음', lang: 'ko' },
  { path: '/piggy', label: 'PROJECT PIGGY', lang: 'en' },
  { path: '/strangers', label: 'STRANGERS', lang: 'en' },
  { path: '/coin', label: 'FASTERISK COIN', lang: 'en' },
  { path: '/fasteriskan-age', label: 'FASTERISKAN AGE', lang: 'en' },
]

export default function SideBar({ isOpen, onClose }) {
  return (
    <div
      className="fixed top-0 right-0 h-full w-0 bg-white overflow-x-hidden transition-[width] duration-500 z-[2] pt-[50px] grid grid-cols-1 grid-rows-[repeat(11,1fr)]"
      style={{ width: isOpen ? '100%' : 0 }}
    >
      {menuItems.map(({ path, label, lang }) => (
        <div key={path} className="my-2.5 mx-5">
          <Link
            to={path}
            onClick={onClose}
            className={`font-bold text-black text-[22px] no-underline hover:text-[#898989] transition-colors ${lang === 'ko' ? 'font-gothic' : 'font-anek'}`}
            style={lang === 'en' ? { fontStretch: 'expanded' } : undefined}
          >
            {label}
          </Link>
        </div>
      ))}
      <div className="font-anek font-bold my-1 mx-5 text-[#818181] row-start-10" style={{ fontStretch: 'expanded' }}>and more...</div>
      <div className="my-2.5 mx-5 row-start-[11] flex items-center">
        <a href="https://www.instagram.com/flllllllllllk" target="_blank" rel="noopener noreferrer" className="hover:opacity-60">
          <img src="/instagram-icon.png" alt="Instagram" className="w-5 mr-2.5" />
        </a>
        <a href="https://www.youtube.com/@FASTERISK" target="_blank" rel="noopener noreferrer" className="hover:opacity-60">
          <img src="/youtube-icon.png" alt="YouTube" className="w-[25px]" />
        </a>
      </div>
    </div>
  )
}
