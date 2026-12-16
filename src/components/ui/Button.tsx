import type { ReactNode, ButtonHTMLAttributes } from 'react' 
import { getButtonClasses } from './buttonStyles'

type ButtonProps = {
    variant?: 'primary' | 'secondary'
    size?: 'small' | 'medium' | 'large'
    children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

function Button({ variant = 'primary', size = 'medium', children, className, ...rest }: ButtonProps) {
    const finalClasses = getButtonClasses({ variant, size, className })
    
    return (
        <button className={finalClasses} {...rest}>
            {children}
        </button>
    )
}

export default Button
