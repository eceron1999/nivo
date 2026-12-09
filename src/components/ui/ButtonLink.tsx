import type { LinkProps } from "react-router"
import { Link } from 'react-router'
import { getButtonClasses } from "./buttonStyles"

function ButtonLink({ variant = 'primary', size = 'medium', className, children, ...rest }: ButtonLinkProps) {
    const finalClasses = getButtonClasses({ variant, size, className })

    return (
        <Link className={finalClasses} {...rest}>
            {children}
        </Link> 
    )
}

export default ButtonLink

type ButtonLinkProps = {
  variant?: 'primary' | 'secondary'
  size?: 'small' | 'medium' | 'large'
  className?: string
} & Omit<LinkProps, 'className'>