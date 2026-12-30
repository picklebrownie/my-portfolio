import type { Metadata } from 'next'
import M from './icons/M'
import A from './icons/A'
import R from './icons/R'
import Y from './icons/Y'
import V from './icons/V'
import I from './icons/I'
import L from './icons/L'
import E from './icons/E'
import C from './icons/C'
import O from './icons/O'
import G from './icons/G'
import CardFlip from './components/CardFlip'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Education',
  description:
    'Maryville College double major in Computer Science and Mathematics, campus involvement, and study abroad.',
  openGraph: {
    title: 'Education · Kayla Brown',
    description:
      'Maryville College double major in Computer Science and Mathematics, campus involvement, and study abroad.',
  },
}

export default function Education() {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-0 h-lvh w-full bg-anderson-tower-mobile bg-cover bg-center bg-no-repeat md:bg-anderson-tower" />
      <div className="fixed inset-x-0 top-0 z-0 h-lvh w-full bg-white/75" />
      <p className="pointer-events-none fixed top-4 right-4 z-10 max-w-[min(16rem,calc(100vw-5.5rem))] text-right font-antic text-xs text-[#5b0f1b] italic sm:text-sm">
        Tap or click a letter to learn more
      </p>
      <div className="relative z-10 flex min-h-svh w-full flex-col justify-center pt-16 lg:mt-0 lg:h-svh">
        <h1 className="sr-only">Maryville College education</h1>
        <div className="flex flex-col items-center justify-center px-16 sm:flex-row sm:flex-nowrap">
          <CardFlip
            label="M"
            CardFront={<M />}
            CardBack={
              <>
                <span className="font-caveat">double major</span>
                <span className="font-antic">Computer Science</span>
                <span className="font-caveat">and</span>
                <span className="font-antic">Mathematics</span>
              </>
            }
          />
          <CardFlip
            label="A"
            CardFront={<A />}
            CardBack={
              <>
                <span className="font-antic">Bonner Scholars</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="R"
            CardFront={<R />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic">software</span>
                <span className="font-antic">development</span>
                <span className="font-antic">lifecycles</span>
              </>
            }
          />
          <CardFlip
            label="Y"
            CardFront={<Y />}
            CardBack={
              <>
                <span className="font-antic">Student</span>
                <span className="font-antic">Activities Office</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="V"
            CardFront={<V />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic">PHP</span>
                <span className="font-caveat">and</span>
                <span className="font-antic">SQL</span>
              </>
            }
          />
          <CardFlip
            label="I"
            CardFront={<I />}
            CardBack={
              <>
                <span className="font-caveat">set a</span>
                <span className="font-antic">strong foundation</span>
                <span className="font-caveat">for a career in</span>
                <span className="font-antic">software</span>
                <span className="font-antic">development</span>
              </>
            }
          />
          <CardFlip
            label="L, programming team"
            CardFront={<L />}
            CardBack={
              <>
                <span className="font-antic">Computer</span>
                <span className="font-antic">Programming</span>
                <span className="font-antic">Team</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="L, soft skills"
            CardFront={<L />}
            CardBack={
              <>
                <span className="font-caveat">soft skills</span>
                <span className="font-antic text-base">adaptability</span>
                <span className="font-antic text-base">networking</span>
                <span className="font-antic text-base">communication</span>
                <span className="font-antic text-base">problem-solving</span>
              </>
            }
          />
          <CardFlip
            label="E, languages"
            CardFront={<E />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic">C++</span>
                <span className="font-caveat">and</span>
                <span className="font-antic">Java</span>
              </>
            }
          />
        </div>

        <div className="flex flex-col items-center justify-center px-16 pb-8 sm:flex-row sm:flex-nowrap md:pb-48">
          <CardFlip
            label="C"
            CardFront={<C />}
            CardBack={
              <>
                <span className="font-antic">Concert Choir</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="O"
            CardFront={<O />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic text-sm">
                  mathematical modeling
                </span>
                <span className="font-antic text-sm">advanced calculus</span>
                <span className="font-antic text-sm">statistics</span>
                <span className="font-antic text-sm">
                  mathematical proofing
                </span>
              </>
            }
          />
          <CardFlip
            label="L, housing"
            CardFront={<L />}
            CardBack={
              <>
                <span className="font-antic">Residential</span>
                <span className="font-antic">Housing</span>
                <span className="font-antic">Association</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="L, algorithms"
            CardFront={<L />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic text-sm">algorithm design</span>
                <span className="font-antic text-sm">and analysis</span>
                <span className="font-antic text-sm">
                  computer architecture
                </span>
                <span className="font-antic text-sm">user interfaces</span>
              </>
            }
          />
          <CardFlip
            label="E, study abroad"
            CardFront={<E />}
            CardBack={
              <>
                <span className="font-caveat">study abroad</span>
                <span className="font-antic">Morocco</span>
              </>
            }
          />
          <CardFlip
            label="G"
            CardFront={<G />}
            CardBack={
              <>
                <span className="font-antic">Student</span>
                <span className="font-antic">Government</span>
                <span className="font-antic">Association</span>
                <span className="font-caveat">member</span>
              </>
            }
          />
          <CardFlip
            label="E, databases"
            CardFront={<E />}
            CardBack={
              <>
                <span className="font-caveat">studied</span>
                <span className="font-antic">Relational</span>
                <span className="font-antic">Database</span>
                <span className="font-antic">Management</span>
                <span className="font-antic">Systems</span>
              </>
            }
          />
        </div>
      </div>
      <div className="absolute z-10 w-full md:fixed md:bottom-0">
        <Footer tone="education" />
      </div>
    </>
  )
}
