import { Link } from 'react-router'
import { interactiveTextClasses } from '../../lib/styles'

function Footer() {
    const linkClasses = `text-sm text-nivo-muted rounded-sm ${interactiveTextClasses}`
    return (
        <footer className='px-6 py-12 bg-nivo-surface border-t border-nivo-border sm:px-8 lg:px-12'>
            <div className='flex flex-col items-center mx-auto max-w-7xl gap-10 text-center'>
                <div className='flex flex-col w-full gap-10 lg:flex-row'>
                    {/* Brand Section */}
                    <div className='flex flex-col gap-2 items-center lg:flex-1'>
                        <h2 className='text-2xl font-semibold tracking-widest'>NIVO</h2>
                        <p className='text-sm text-nivo-muted'>Technology. Refined.</p>
                    </div>

                    {/* Shop Section */}
                    <div className='flex flex-col items-center w-full pt-8 gap-4 border-t border-nivo-border lg:flex-1 lg:pt-0 lg:border-t-0'>
                        <h3 className='text-base font-semibold uppercase tracking-widest'>Shop</h3>

                        <nav aria-label='Shop navigation' className='flex flex-col items-center'>
                            <ul className='flex flex-col items-center gap-3'>
                                <li><Link to="/shop" className={linkClasses}>All Products</Link></li>
                                <li><Link to="/smartphones" className={linkClasses}>Smartphones</Link></li>
                                <li><Link to="/laptops" className={linkClasses}>Laptops</Link></li>
                                <li><Link to="/audio" className={linkClasses}>Audio</Link></li>
                                <li><Link to="/tablets" className={linkClasses}>Tablets</Link></li>
                            </ul>
                        </nav>
                    </div>

                    {/* Connect Section */}
                    <div className='flex flex-col items-center w-full pt-8 gap-4 border-t border-nivo-border lg:flex-1 lg:pt-0 lg:border-t-0'>
                        <h3 className='text-base font-semibold uppercase tracking-widest'>Connect</h3>

                        <nav aria-label='Social links' className='flex flex-col items-center'>
                            <ul className='flex flex-col items-center gap-3'>
                                <li>
                                    <a href="https://github.com/eceron1999/nivo" target="_blank" rel="noopener noreferrer" className={linkClasses}>GitHub</a>
                                </li>

                                <li>
                                    <a href="https://www.linkedin.com/in/ernesto-ceron" target="_blank" rel="noopener noreferrer" className={linkClasses}>LinkedIn</a>
                                </li>
                            </ul>
                            
                        </nav>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className='flex flex-col items-center w-full pt-8 gap-3 border-t border-nivo-border'>
                    <p className='text-xs text-nivo-muted'>&copy; {new Date().getFullYear()} NIVO. Built by Ernesto Ceron.</p>

                    <p className='max-w-md text-xs leading-relaxed text-nivo-muted'>NIVO is an independent portfolio project. All product names, logos, and trademarks belong to their respective owners.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer