import { Pause } from 'lucide-react'
import { useState } from 'react'
// import Snowfall from 'react-snowfall'
import YouTube from 'react-youtube'
import { cn } from '@/helpers/cn'
import { Modal } from '@/components/modal'
import { Timer } from '@/components/timer'

const random = [
  { code: 'QHfTyNQt4sk', start: 11 }, // Xmas
  { code: 'n9tWfOudupE', start: 1 }, // Xmas
  { code: 'gfF8jzBVWvM', start: 3000 }, // Fred 2026
  { code: 'cVGJWZVFna4', start: 20 }, // xmas mashup 2026
  { code: 'iJq-Ln2D_gk', start: 1 } // xmas mashup 2026
  // ##########

  // { code: 'GEsU4IcUh2o', start: 0 } // 2025 mashup
  // { code: 'RLn5qNngGn4', start: 71 } // domingo
  // { code: 'OcKMvf6PCgg', start: 0 } // 2025 mashup
  // { code: 'vD479G8PvCQ', start: 17 } // 2025 mashup
  // ##########

  // { code: 'knqGVAqSWxg', start: 132 }, // 2025 mashup
  // { code: 'nZeti_YyjrQ', start: 26 }, // 2025 mashup
  // { code: 'kfcBUw4zU8o', start: 444 }, // 2025 mashup
  // { code: 'uhzy7JaU2Zc', start: 0 } // LIPS
  // { code: '3tmd-ClpJxA', start: 36 }, // Taylor
  // { code: 'LtdJx-R_nC4', start: 0 }, // 2025 mashup
  // { code: 'e4whRXxnF4Q', start: 0 } // compilation 1
  // { code: 'e_7m23pgqK4', start: 0 } // compilatoin 2
] as const

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max)
}

const YouTubeWrapper = ({ index }: { index: number }) => {
  const { code, start } = random[index]

  return (
    <div className="relative flex w-full flex-[3] items-center justify-center">
      <YouTube
        // className={[0, 1].includes(index) ? 'h-screen w-screen' : 'absolute inset-0 h-full w-full'}
        className={'absolute inset-0 h-full w-full'}
        videoId={code}
        opts={{
          playerVars: {
            start: start,
            autoplay: 1
          }
        }}
      />
    </div>
  )
}

const IntermissionBody = ({
  setIsOpened,
  index
}: {
  index: number
  setIsOpened: (T: boolean) => void
}) => {
  return (
    <Modal className="bg-game-400" isOpened onClose={() => setIsOpened(false)}>
      {/*<Snowfall />*/}
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="absolute z-[999] flex h-[400px] w-[400px] items-center justify-center rounded-full bg-pink-200 p-12">
          <div className="absolute h-full w-full animate-[grow_.5s_ease-in-out_infinite] rounded-full bg-game-200 text-9xl text-[150px] opacity-80" />
          <h2 className="mb-4 animate-ping text-6xl lg:text-9xl">
            <Timer length={180} />
          </h2>
        </div>
        <div>
          <YouTubeWrapper index={index} />
        </div>
      </div>
    </Modal>
  )
}

export const IntermissionModal = () => {
  const [isOpened, setIsOpened] = useState(false)
  const index = getRandomInt(random.length)

  function onOpen() {
    setIsOpened(true)
  }

  return (
    <>
      <button
        className={cn(
          'h-12 w-12 rounded-md border-2 border-game-100 text-4xl text-game-200',
          'flex items-center justify-center'
        )}
        onClick={onOpen}
      >
        <Pause />
      </button>

      {isOpened && <IntermissionBody index={index} setIsOpened={setIsOpened} />}
    </>
  )
}
