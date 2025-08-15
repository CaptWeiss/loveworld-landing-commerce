import Image from "next/image";
import Link from "next/link";
import React from "react";
import Button from "@/components/ui/Button";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-[#ebebeb]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <div className="w-[202px] flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/figma/img_27.jpg" alt="Loveworld Dept Logo" width={120} height={24} />
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#programs" className="nav-link">Programs</Link>
          <Link href="#initiatives" className="nav-link">Initiatives</Link>
          <Link href="#publications" className="nav-link">Publications</Link>
          <Link href="#registry" className="nav-link">Registry</Link>
          <Link href="#procurement" className="nav-link">Procurement</Link>
          <Link href="#hub" className="nav-link">Hub</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button size="sm" variant="outline">Sign in</Button>
          <Button size="sm">Registry</Button>
        </div>
      </div>
    </header>
  );
}


