import type { ReactNode, ButtonHTMLAttributes } from 'react' 

function Button({ variant = 'primary', size = 'medium', children, className, ...rest }: ButtonProps) {
    const baseClasses = 'font-medium rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-nivo-gold focus-visible:outline-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
    const variantClasses = variant === 'primary' ? 'bg-nivo-gold text-nivo-bg active:brightness-90 hover:-translate-y-0.5 hover:brightness-95 hover:shadow-lg hover:shadow-nivo-gold/10' : 'bg-transparent text-nivo-text border border-nivo-gold hover:bg-nivo-gold/10'
    const sizeClasses = size === 'small' ? 'px-3 py-2' : size === 'medium' ? 'px-5 py-3' : 'px-7 py-4'

    const combinedClasses = `${variantClasses} ${baseClasses} ${sizeClasses}`
    const finalClasses = `${combinedClasses} ${className ?? ''}`

    return (
        <button className={finalClasses} {...rest}>
            {children}
        </button>
    )
}

export default Button

type ButtonProps = {
    variant?: 'primary' | 'secondary'
    size?: 'small' | 'medium' | 'large'
    children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>