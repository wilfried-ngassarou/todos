import type { MouseEvent } from "react"
import { Check } from "./svgs/check"
import clsx from "clsx"

interface Props {
  item: { name: string, isDone: boolean }
  onClick: (e: MouseEvent<HTMLDivElement>) => void
}

export const Item = ({ item, onClick }: Props) => {
  const { name, isDone } = item
  const text = name[0].toUpperCase() + name.slice(1)

  const clipPath = `inset(0 ${!isDone ? '100%' : '0'} 0 0)`


  return (
    <div 
      className="flex items-center gap-2 cursor-default"
      onClick={onClick}
      data-name={name}
    >
      <div 
        className={clsx(
          "w-6 h-6 border-[1.5px] flex justify-center items-center duration-150 ease-in-out",
          isDone ? 'bg-black' : 'bg-white delay-75'
        )}
      >
        <Check hide={!isDone} />
      </div>
      <div className="relative w-fit font-medium">
        <span className="relative">
          {text}
        </span>
        <span 
          className="absolute inset-0 text-gray-400 duration-300 ease-in-out"
          style={{ clipPath }}
        >
          {text}
        </span>
        <div 
          className="absolute w-full h-0.5 bg-gray-400 top-1/2 translate-y-1/2 duration-300 ease-in-out" 
          style={{ clipPath }}
        />
      </div>

    </div>
  )
}