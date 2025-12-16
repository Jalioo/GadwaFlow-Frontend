"use client";

import Link from "next/link";
import Image from "next/image";
import HamburgerButton from "@/layouts/hamburger-button";
import { PiMagnifyingGlass } from "react-icons/pi";
import cn from "@utils/class-names";
import Sidebar from "@/layouts/beryllium/beryllium-sidebar-drawer";
import HeaderMenuRight from "@/layouts/header-menu-right";
import StickyHeader from "@/layouts/sticky-header";
import { useTranslation } from "@/app/i18n/client";
import SearchWidget from "@/app/shared/search/search";

export default function Header({
  className,
  lang,
}: {
  className?: string;
  lang?: string;
}) {
  const { t } = useTranslation(lang!, "common");
  return (
    <StickyHeader
      className={cn(
        "z-[990] justify-between bg-white xl:pe-8  dark:bg-gray-50/50",
        className
      )}
    >
      <div className="hidden items-center gap-3 xl:flex">
        <Link
          aria-label="Site Logo"
          href={"/"}
          className="me-4 hidden w-[155px] shrink-0 text-gray-800 hover:text-gray-900 lg:me-5 xl:block"
        >
          <Image src="/Gadwa-logo.png" alt="Gadwa Logo" width={155} height={40} className="max-w-[155px]" unoptimized />
        </Link>
      </div>

      <div className="flex w-full items-center justify-between">
        <div className="flex items-center xl:w-auto">
          <HamburgerButton
            view={<Sidebar className="static w-full 2xl:w-full" lang={lang} />}
          />
          <Link
            aria-label="Site Logo"
            href="/"
            className="me-4 w-9 shrink-0 text-gray-800 hover:text-gray-900 lg:me-5 xl:hidden"
          >
            <Image src="/Gadwa-logo.png" alt="Gadwa Logo" width={36} height={36} className="w-9 h-9" unoptimized />
          </Link>
        </div>

        <div className="flex flex-1 justify-center">
          <SearchWidget
            icon={<PiMagnifyingGlass className="me-3 h-[20px] w-[20px]" />}
            className="xl:w-[500px]"
            t={t}
          />
        </div>

        <div className="flex items-center justify-end">
          <HeaderMenuRight lang={lang} />
        </div>
      </div>
    </StickyHeader>
  );
}
