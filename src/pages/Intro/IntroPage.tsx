import Events from './sections/Events/Events'
import Hero from './sections/Hero/Hero'
import Mentors from './sections/Mentors/Mentors'
import Room from './sections/Room/Room'
import Shop from './sections/Shop/Shop'
import Study from './sections/Study/Study'

function IntroPage() {
  return (
    <main>
      <Hero />
      <Mentors />
      <Room />
      <Study />
      <Events />
      <Shop />
    </main>
  )
}

export default IntroPage
