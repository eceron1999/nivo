import Button from '../components/ui/Button'
import aurelX1Image from '../assets/images/aurel-x1.png'

function HomePage() {
  return (
    <section className="w-full bg-nivo-hero">
      <div className="grid grid-cols-1 items-center mx-auto max-w-7xl px-6 pt-8 pb-12 gap-8">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-semibold text-center tracking-tight leading-[1.05]">
            Technology. 
            <span className="block text-nivo-gold">Refined.</span>
          </h1>

          <p className="hidden max-w-md mt-4 text-base leading-relaxed text-nivo-muted">
            A more considered listening experience.
          </p>

          <div className="relative flex items-center justify-center mt-5">
            <img src={aurelX1Image} alt='AUREL X1 premium over-ear headphones in matte black' className="w-full max-w-105 h-auto object-contain" />
          </div>

          <Button variant="primary" size="large" className="mt-6">
            Explore Audio
          </Button>
        </div>
      </div>
    </section>
  )
}

export default HomePage