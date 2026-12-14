/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import { MdSpaceDashboard } from 'react-icons/md'
import { AiOutlineSearch } from 'react-icons/ai'
import { FcCameraIdentification } from 'react-icons/fc'
import { BsFillMicFill } from 'react-icons/bs'
export default function Home() {
  return (
    <div className=" flex flex-col w-full min-h-screen">
      <section className="bg-blue-700 w-full py-4 px-4 flex justify-end items-center gap-3">
        <a href="">GMail</a>
        <a href="">Imagens</a>
        <MdSpaceDashboard />
        <div className="rounded-full hover:border-zinc-800 w-20 h-20 overflow-hidden ">
          <img
            className="w-full h-full min-w-full min-h-full"
            src="https://lh3.googleusercontent.com/ogw/AOLn63HRYXxx_Pk0LAH2c2Yd4-qg7qduR3u11s8qJVv8bA=s32-c-mo"
            alt=""
          />
        </div>
      </section>
      <section className="bg-red-700 w-full flex-1  justify-center items-center">
        <div className="flex flex-col flex[0.7] border w-[70%] items-center">
          <header className="w-full py-4 px-4 justify-center items-center">
            <div>
              <img
                src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_light_color_272x92dp.png"
                alt=""
              />
            </div>
          </header>
          <main>
            <section>
              <AiOutlineSearch />
              <input className=" flex flex-1" type="search" name="" id="" />
              <BsFillMicFill />
              <FcCameraIdentification />
            </section>
            <section>
              <button>Google Search</button>
              <button>I am Felling Lucky</button>
            </section>
          </main>
          <footer>
            <p>Google offered in:</p>
            <a href="">Português (Brasil)</a>
          </footer>
        </div>
      </section>
      <section className="bg-green-700 w-full py-4 px-4"></section>
    </div>
  )
}
