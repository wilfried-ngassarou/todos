import { useEffect, useState } from "react"

export const useScreenSize = () => {
  const handleResize = () => {
    const size = {
      width: window.innerWidth,
      height: window.innerHeight
    }

    setSize({...size})
  }

  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    handleResize()

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return {...size}
}