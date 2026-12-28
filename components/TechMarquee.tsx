import Bootstrap from '@/components/icons/Bootstrap'
import Cake from '@/components/icons/Cake'
import Claude from '@/components/icons/Claude'
import Docker from '@/components/icons/Docker'
import Git from '@/components/icons/Git'
import Grok from '@/components/icons/Grok'
import Javascript from '@/components/icons/Javascript'
import Laravel from '@/components/icons/Laravel'
import Mysql from '@/components/icons/Mysql'
import Next from '@/components/icons/Next'
import Php from '@/components/icons/Php'
import ReactIcon from '@/components/icons/React'
import Tailwind from '@/components/icons/Tailwind'
import Vercel from '@/components/icons/Vercel'
import Vscode from '@/components/icons/Vscode'

const icons = [
  { name: 'VS Code', Icon: Vscode },
  { name: 'Git', Icon: Git },
  { name: 'JavaScript', Icon: Javascript },
  { name: 'PHP', Icon: Php },
  { name: 'CakePHP', Icon: Cake },
  { name: 'Docker', Icon: Docker },
  { name: 'MySQL', Icon: Mysql },
  { name: 'Bootstrap', Icon: Bootstrap },
  { name: 'Laravel', Icon: Laravel },
  { name: 'Tailwind CSS', Icon: Tailwind },
  { name: 'Claude', Icon: Claude },
  { name: 'Vercel', Icon: Vercel },
  { name: 'Next.js', Icon: Next },
  { name: 'React', Icon: ReactIcon },
  { name: 'Grok', Icon: Grok },
]

function IconRow({ hidden }: { hidden?: boolean }) {
  return (
    <div
      className="flex size-fit gap-4 px-2 opacity-70"
      aria-hidden={hidden ? true : undefined}
    >
      {icons.map(({ name, Icon }) => (
        <span key={name} className="inline-flex" title={name}>
          <Icon width={72} height={72} aria-hidden="true" />
          <span className="sr-only">{name}</span>
        </span>
      ))}
    </div>
  )
}

export default function TechMarquee() {
  return (
    <section className="relative h-fit w-full lg:absolute lg:bottom-6 xl:bottom-8">
      <p className="sr-only">
        Technologies I work with include VS Code, Git, JavaScript, PHP, CakePHP,
        Docker, MySQL, Bootstrap, Laravel, Tailwind CSS, Claude, Vercel,
        Next.js, React, and Grok.
      </p>
      <div className="absolute inset-0 flex bg-gradient-radial from-white via-transparent to-transparent" />
      <div className="relative flex overflow-x-hidden">
        <div className="relative flex animate-marquee motion-reduce:animate-none">
          <IconRow />
          <IconRow hidden />
        </div>
        <div className="absolute top-0 flex animate-marquee2 motion-reduce:hidden">
          <IconRow hidden />
          <IconRow hidden />
        </div>
      </div>
    </section>
  )
}
