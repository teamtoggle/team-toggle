import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { key } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  return null
}

export default ScrollToTop
