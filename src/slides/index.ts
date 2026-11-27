import { lazy, type ComponentType } from 'react'
import type { SlideProps } from '../components/ui/SlideHeader'
import Slide01 from './Slide01'
import Slide03 from './Slide03'
import Slide04 from './Slide04'
import Slide09 from './Slide09'
import Slide10 from './Slide10'
import Slide11 from './Slide11'
import Slide12 from './Slide12'
import Slide13 from './Slide13'
import Slide14 from './Slide14'
import Slide15 from './Slide15'

/** Las escenas con 3D se cargan bajo demanda para que la portada abra rápido. */
const Slide02 = lazy(() => import('./Slide02'))
const Slide05 = lazy(() => import('./Slide05'))
const Slide06 = lazy(() => import('./Slide06'))
const Slide07 = lazy(() => import('./Slide07'))
const Slide08 = lazy(() => import('./Slide08'))

/** Cada diapositiva es un componente independiente. */
export const SLIDE_COMPONENTS: ComponentType<SlideProps>[] = [
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08,
  Slide09, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15,
]

/** Precarga de las escenas 3D después de abrir la portada. */
export const preload3D = () => { import('./Slide02'); import('./Slide05'); import('./Slide06'); import('./Slide07'); import('./Slide08') }
