import Footprints from './footprints/Footprints'
import styles from './IntroPage.module.css'
import Closing from './sections/Closing/Closing'
import Events from './sections/Events/Events'
import Hero from './sections/Hero/Hero'
import Mentors from './sections/Mentors/Mentors'
import Roles from './sections/Roles/Roles'
import Room from './sections/Room/Room'
import Shop from './sections/Shop/Shop'
import Study from './sections/Study/Study'

function IntroPage() {
  return (
    <main className={styles.page}>
      <Hero />
      <Mentors />
      <Room />
      <Study />
      <Events />
      <Shop />
      <Roles />
      <Closing />
      <Footprints />
    </main>
  )
}

export default IntroPage
