import { Link } from "react-router"
import { Search, ShoppingBag, Menu, X } from "lucide-react"
import { useState } from "react"

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const interactiveTextClasses = 'hover:text-nivo-gold active:text-nivo-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg transition-colors duration-200'
    const navLinkClasses = `text-base font-medium text-nivo-muted rounded-sm lg:text-sm ${interactiveTextClasses}`
    const iconButtonClasses = `inline-flex shrink-0 items-center justify-center w-11 h-11 text-nivo-muted rounded-md cursor-pointer ${interactiveTextClasses}`
    const closeMenu = () => setIsMenuOpen(false)

    return (
        <header className="w-full border-b border-nivo-border">
            <div className="flex items-center justify-between px-6 py-4 lg:gap-8">
                <Link to="/" className={`text-2xl font-semibold tracking-widest ${interactiveTextClasses}`}>
                    NIVO
                </Link>

                <nav id="mobile-navigation" aria-label="Main navigation" className={`flex flex-col fixed right-0 top-0 z-50 w-4/5 max-w-sm h-screen p-6 gap-6 bg-nivo-surface transition-transform duration-300 ease-in-out lg:visible lg:flex-row lg:flex-1 lg:items-center lg:justify-center lg:static lg:z-auto lg:w-auto lg:max-w-none lg:h-auto lg:p-0 lg:gap-6 lg:bg-transparent lg:translate-x-0 lg:transition-none ${isMenuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'}`}>
                    <button type="button" aria-label="Close navigation menu" onClick={closeMenu} className={`self-end lg:hidden ${iconButtonClasses}`}>
                        <X />
                    </button>

                    <Link to="/shop" onClick={closeMenu} className={navLinkClasses}>Shop</Link>
                    <Link to="/smartphones" onClick={closeMenu} className={navLinkClasses}>Smartphones</Link>
                    <Link to="/laptops" onClick={closeMenu} className={navLinkClasses}>Laptops</Link>
                    <Link to="/audio" onClick={closeMenu} className={navLinkClasses}>Audio</Link>
                    <Link to="/cameras" onClick={closeMenu} className={navLinkClasses}>Cameras</Link>
                    <Link to="/wearables" onClick={closeMenu} className={navLinkClasses}>Wearables</Link>
                </nav>

                <div className="flex items-center gap-2">
                    {/* Search Icon */}
                    <button type="button" aria-label="Search products" className={iconButtonClasses}>
                        <Search className="w-5 h-5" />
                    </button>

                    {/* Shopping Cart Icon */}
                    <Link to="/cart" aria-label="Shopping cart" className={iconButtonClasses}>
                        <ShoppingBag className="w-5 h-5" />
                    </Link>

                    {/* Hamburger Menu */}
                    <button type="button" aria-label="Open navigation menu" aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen(true)} className={`lg:hidden ${iconButtonClasses}`}>
                        <Menu className="w-6 h-6" />
                    </button>
                </div>

            </div>

            {/* Hamburger Menu Overlay */}
            {isMenuOpen && (
                <button type="button" aria-label="Close navigation menu" onClick={closeMenu} className="fixed inset-0 z-40 bg-nivo-bg/70 lg:hidden"></button>
            )}

        </header>
    )
}

export default Navbar