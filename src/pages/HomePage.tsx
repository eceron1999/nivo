import Button from '../components/ui/Button'
import aurelX1Image from '../assets/images/aurel-x1.png'
import sonaraBudsImage from '../assets/images/sonara-buds-pro.png'
import vyraBudsImage from '../assets/images/vyra-move-earbuds.png'
import { Link } from 'react-router'

function HomePage() {
  const linkClasses = "group flex flex-col bg-nivo-surface border border-nivo-border rounded-2xl overflow-hidden active:border-nivo-gold active:bg-nivo-bg hover:border-nivo-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg transition-colors duration-200"
  const imgDivClasses = "relative flex items-center justify-center aspect-[4/3] overflow-hidden"
  const imgClasses = "w-full h-full object-cover"
  const imgLabelClasses = "text-base font-semibold px-4 py-3 text-center border-t border-nivo-border"

  return (
    <>
    {/* Hero Section */}
    <section className="w-full min-h-[74svh] bg-nivo-hero">
      <div className="flex flex-col mx-auto max-w-7xl min-h-[74svh] px-6 pt-8 pb-12 gap-8">
        <div className="flex flex-col flex-1 items-center justify-between">
          <div className='flex flex-col items-center'>
            <h1 className="text-5xl font-medium text-center tracking-tight leading-[1.05]">
              Technology. 
              <span className="block text-nivo-gold">Refined.</span>
            </h1>

            <div className='w-9 h-px mt-4 bg-nivo-gold'></div>
          </div>

          <p className="hidden max-w-md mt-4 text-base leading-relaxed text-nivo-muted">
            A more considered listening experience.
          </p>

          <div className="relative flex items-center justify-center">
            <img src={aurelX1Image} alt='AUREL X1 premium over-ear headphones in matte black' className="w-full max-w-105 h-auto object-contain" />
          </div>

          <Button variant="primary" size="large">
            Explore Audio
          </Button>
        </div>
      </div>
    </section>

    {/* Categories Section */}
    <section className='w-full px-6 pt-10 pb-16'>
      <h2 className='text-2xl font-semibold tracking-tight text-center'>Explore Categories</h2>

      <p className='mt-2 text-sm text-center text-nivo-muted'>
        Discover technology designed around you.
      </p>

      <div className="grid grid-cols-2 mt-8 gap-4">
        <Link to="/smartphones" className={linkClasses}>
          <div className={imgDivClasses}>
            <img src={aurelX1Image} alt="" className={imgClasses} />
          </div>

          <span className={imgLabelClasses}>Smartphones</span>
        </Link>

        <Link to="/laptops" className={linkClasses}>
          <div className={imgDivClasses}>
            <img src={sonaraBudsImage} alt="" className={imgClasses} />
          </div>  

          <span className={imgLabelClasses}>Laptops</span>
        </Link>

        <Link to="/tablets" className={linkClasses}>
          <div className={imgDivClasses}>
            <img src={vyraBudsImage} alt="" className={imgClasses} />
          </div>

          <span className={imgLabelClasses}>Tablets</span>
        </Link>

        <Link to="/audio" className={linkClasses}>
          <div className={imgDivClasses}>
            <img src={vyraBudsImage} alt="" className={imgClasses} />
          </div>

          <span className={imgLabelClasses}>Audio</span>
        </Link>
      </div>
    </section>
    </>
  )
}

export default HomePage