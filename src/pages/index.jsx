import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="relative">
      <div className="pt-[50px] h-[95vh] bg-primary flex justify-center items-center overflow-hidden">
        <Link to="/">
          <img src="/logowhite.png" alt="FASTERISK" className="w-full" />
        </Link>
      </div>
      <div className="h-[250px] bg-gradient-to-b from-primary to-primary pt-[110px] text-center" />
      <div className="h-[250px] bg-gradient-to-b from-primary to-primary-dark pt-[110px] text-center" />
      <div className="bg-primary-dark h-[105vh] font-hanna text-primary-light text-[100px] flex justify-center text-center overflow-hidden">
        <div>
          ******************************<br />
          *******************************<br />
          ******************************<br />
          ***************<a href="https://www.instagram.com/flllllllllllk" className="text-yellow-400 no-underline">*</a>***************<br />
          ******************************<br />
          *******************************<br />
          ******************************<br />
          *******************************<br />
          ******************************<br />
        </div>
      </div>
    </div>
  )
}
