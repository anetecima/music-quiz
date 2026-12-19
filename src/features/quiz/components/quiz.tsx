import type { IGame } from '@/types/Types'
import { useRouter } from 'next/router'
import { Moon, Snowflake, Sun } from 'lucide-react'
import Snowfall from 'react-snowfall'
import { cn } from '@/helpers/cn'
import { getImgFromLocalStorage } from '@/helpers/helpers.storage'
import { useIsClient } from '@/hooks/useIsClient'
import { IntermissionModal } from '@/features/quiz/components/quiz.intermission'
import { HomeButton } from '@/components/homeButton'
import { ThemeModeButton } from '@/components/themeProvider'
import { SNOWFLAKES_KEY } from '../../../const'
import { QuizProvider, useSelectGameObj } from '../quiz.store'
import { QuizAnswers } from './quiz.answers'
import { QuizQuestion } from './quiz.question'

const SnowFall = () => {
  const isClient = useIsClient()

  return isClient ? <Snowfall /> : null
}

const Categories = () => {
  const gameObj = useSelectGameObj()

  if (!gameObj) {
    return <div>Loading</div>
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-12 overflow-auto py-5">
      {gameObj?.map((item: IGame['gameObject'][number], categoryIndex: number) => (
        <article
          key={categoryIndex}
          className={cn('rounded-lg border-4 border-game-100 bg-white px-5 shadow-xl')}
        >
          <div className="translate-y-[-50%] text-center">
            <h2 className="inline overflow-hidden text-ellipsis whitespace-nowrap rounded-lg bg-game-100 px-4 text-[28px] font-semibold">
              {item.categoryName}
            </h2>
          </div>

          <div className="flex items-center justify-center gap-4 px-5 pb-4">
            {item.options.map((item, index) => (
              <QuizQuestion
                key={index}
                question={item}
                questionIndex={index}
                categoryIndex={categoryIndex}
              />
            ))}
          </div>
          {/*<div className="absolute inset-0">
            <img src="https://c.tenor.com/i8dFWAyMu1MAAAAC/tenor.gif" width="460" height="166" />
          </div>*/}
        </article>
      ))}
    </div>
  )
}

const SnowOverlay = () => {
  const hasSnow = localStorage.getItem(SNOWFLAKES_KEY)

  if (!hasSnow) {
    return null
  }

  return (
    <div className="pointer-events-none absolute left-0 top-0 z-[111] h-full w-full">
      <div className="px-22 h-full w-full">
        <SnowFall />
      </div>
    </div>
  )
}

const SnowBtn = () => {
  const router = useRouter()
  const keyName = SNOWFLAKES_KEY
  const hasSnow = localStorage.getItem(keyName)

  function setItem() {
    if (!hasSnow) {
      localStorage.setItem(keyName, JSON.stringify(!hasSnow))
    } else {
      localStorage.removeItem(keyName)
    }
    router.reload()
  }

  return (
    <button onClick={setItem} className={cn('z-[2] cursor-pointer rounded-md bg-game-100 p-3')}>
      <Snowflake />
    </button>
  )
}

const TopNav = () => {
  const isClient = useIsClient()

  return (
    <div className="flex items-center">
      <div className="flex grow items-center gap-2">
        <HomeButton />
        <ThemeModeButton />

        {isClient && (
          <>
            <SnowBtn />
            <SnowOverlay />
          </>
        )}
      </div>
      <div>
        <IntermissionModal />
      </div>
    </div>
  )
}

export const QuizGame = () => {
  // bg-image settings
  const style = getImgFromLocalStorage()

  return (
    <QuizProvider>
      <article className="bg-fur relative h-screen" style={style || {}}>
        <section className="flex h-full flex-col justify-between p-2">
          <TopNav />
          <Categories />

          <div className="shrink-0 pt-10">
            <QuizAnswers />
          </div>
        </section>
      </article>
    </QuizProvider>
  )
}
