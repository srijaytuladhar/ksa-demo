import Image from "next/image";
import Link from "next/link";
import { HeaderActions, MenuButton } from "./header-actions";
import { NAV_LINKS } from "./nav";
import logo from "@/public/brand/logo.png";

export function Header() {
  return (
    <>
      <aside aria-label="Shop notice" className="bg-deep px-4 py-1.5 text-center text-xs font-medium tracking-wide text-white sm:text-[0.8125rem]">
        100% authentic products · Cash on delivery across Nepal
      </aside>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="shell flex h-16 items-center justify-between gap-2 lg:h-[4.5rem]">
          <div className="flex min-w-0 items-center gap-1">
            <MenuButton />
            <Link href="/" className="flex min-h-11 items-center gap-2" aria-label="KSA Korean Skin Aesthetic, home">
              <Image src={logo} alt="" sizes="64px" loading="eager" className="h-11 w-auto lg:h-12" />
              <span aria-hidden="true" className="display text-[1.0625rem] !leading-[1.05] sm:text-xl">
                Korean Skin
                <br />
                Aesthetic
              </span>
            </Link>
          </div>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium hover:bg-mist xl:px-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <HeaderActions />
        </div>
      </header>
    </>
  );
}
