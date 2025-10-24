import { Link } from '@heroui/link'
import { Navbar as HeroUINavbar, NavbarBrand, NavbarContent } from '@heroui/navbar'

export const Navbar = () => {
  return (
    <HeroUINavbar
      classNames={{ base: 'border-b border-default-200' }}
      maxWidth="xl"
      position="sticky"
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand className="max-w-fit gap-3">
          <Link className="flex items-center justify-start gap-1" color="foreground" href="/">
            <p className="font-slab font-bold text-inherit">Transaction Manager</p>
          </Link>
        </NavbarBrand>
      </NavbarContent>
    </HeroUINavbar>
  )
}
