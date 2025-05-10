import { useState, type MouseEvent } from "react"
import { Item } from "./item"
import { defaultTasks } from "../constants"
import Confetti from "react-confetti"
import { useScreenSize } from "../hooks"

export const Todo = () => {
  const [tasks, setTasks] = useState(defaultTasks)
  const [runConfetti, setRunConfetti] = useState(false)

  const { width, height } = useScreenSize()

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement

    const name = target.closest<HTMLElement>('[data-name]')?.dataset.name;
    if (!name) throw new Error('Incorrect item (data-name) is missing')
  
    const updatedTasks = tasks.map(t => {
      if (t.name !== name) return t

      return ({
        name: t.name,
        isDone: !t.isDone
      })
    })

    setTasks(updatedTasks)

    const allTasksAreDone = updatedTasks.filter(t => t.isDone === false).length === 0

    if (allTasksAreDone) {
      if (runConfetti) return 

      setRunConfetti(true)
    }
  }


  return (
    <section>
      <Confetti 
        run={runConfetti}
        recycle={false}
        numberOfPieces={400}
        width={width} 
        height={height} 
      />
      <h1 className="mb-8 font-semibold text-xl">My Tasks</h1>
      <div className="flex flex-col gap-3">
        {tasks.map((item) => (
          <Item key={item.name} item={item} onClick={handleClick} />
        ))}
      </div>
    </section>
  )
}