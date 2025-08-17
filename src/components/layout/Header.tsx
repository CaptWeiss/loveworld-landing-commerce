import Image from "next/image";
import Link from "next/link";
import LWL_LOGO from "@/assets/img/logo-01.png";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { Button } from "../atoms/Button";
import { RxHamburgerMenu } from "react-icons/rx";

const LEFT_NAV_LINKS = [
  {
    label: "Programs",
    href: "/#",
  },
  {
    label: "Initiatives",
    href: "/#",
  },
  {
    label: "Publications",
    href: "/#",
  }
];

const RIGHT_NAV_LINKS = [
  {
    label: "Registry",
    href: "/#",
  },

  {
    label: "Procurement",
    href: "/#",
  },
  {
    label: "Hub",
    href: "/#",
  }
]

export function Header() {
  return (
    <header className="w-full flex items-center justify-between bg-white/80 backdrop-blur-[37.1px] sticky top-0 z-50 h-[72px] border-b border-soft-200">
      <div className="w-14 h-14 p-2 flex items-center justify-center border-r border-soft-200 text-primary">
        <RxHamburgerMenu />
      </div>
      <nav className="flex items-center justify-between w-full max-w-[802px] px-4">
        <ul className="flex items-center justify-center gap-4">
          {
            LEFT_NAV_LINKS.map((link) => (
              <li key={link.label} className="flex items-center gap-1">
                <Link href={link.href}>{link.label}</Link>
                <span className="text-sm"><MdOutlineKeyboardArrowDown /></span>
              </li>
            ))
          }
        </ul>
        <Image src={LWL_LOGO} alt="LoveWorld" width={50} height={50} />
        <ul className="flex items-center justify-center gap-4">
          {
            RIGHT_NAV_LINKS.map((link) => (
              <li key={link.label} className="flex items-center gap-1">
                <Link href={link.href}>{link.label}</Link>
                <span className="text-sm"><MdOutlineKeyboardArrowDown /></span>
              </li>
            ))
          }
        </ul>
      </nav>
      <div className="p-8 flex items-center justify-center border-l border-soft-200">
        <Button className="bg-primary! text-white">Registry</Button>
      </div>
    </header>
  );
}
