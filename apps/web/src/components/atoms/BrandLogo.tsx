import logoUrl from '../../assets/logo.svg'

type BrandLogoProps = {
  className?: string
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return <img className={className} src={logoUrl} alt="Code Connect" />
}
