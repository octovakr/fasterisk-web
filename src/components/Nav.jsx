import { Link } from 'react-router-dom'

export default function Nav({ variant = 'default', isTransparent = false, isSidebarOpen, onMenuClick, onClose }) {
  return (
    <nav className={`fixed top-0 left-0 right-0 h-[50px] px-2.5 ${isTransparent ? 'bg-white/0' : 'bg-white'} flex justify-between items-center z-[3]`}>
      <div className="flex-1">
        {variant === 'back' ? (
          <Link to="/aboutus" onClick={onClose} className="inline-block">
            <img src="/backarrow-icon.png" alt="Back" className="w-5 cursor-pointer hover:opacity-60" />
          </Link>
        ) : (
          <Link to="/aboutus" onClick={onClose} className="font-anek font-bold text-black text-sm no-underline hover:underline" style={{ fontStretch: 'expanded' }}>
            ABOUT US
          </Link>
        )}
      </div>
      <div className="flex-1 text-center">
        <Link to="/" onClick={onClose} className="inline-block">
          <img src="/asterisk.png" alt="FASTERISK" className="w-5 cursor-pointer" />
        </Link>
      </div>
      <div className="flex-1 text-right">
        <button type="button" onClick={onMenuClick} className="bg-transparent border-none p-0 cursor-pointer">
          <img
            src={isSidebarOpen ? '/x-icon.png' : '/menu-icon.png'}
            alt={isSidebarOpen ? 'Close' : 'Menu'}
            className="w-5 cursor-pointer hover:opacity-60"
          />
        </button>
      </div>
    </nav>
  )
}
