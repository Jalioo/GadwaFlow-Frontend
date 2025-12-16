"use client";

import type { ReactNode } from "react";
import { SAFlag } from "@components/icons/language/SAFlag";
import { USFlag } from "@components/icons/language/USFlag";
import { usePathname, useRouter } from "next/navigation";
import useQueryParams from "@hooks/use-query-params";
import cn from "@utils/class-names";

type LanguageMenuProps = {
  id: string;
  name: string;
  value: string;
  icon: ReactNode;
};

const languageMenu: LanguageMenuProps[] = [
  {
    id: "en",
    name: "English - EN",
    value: "en",
    icon: <USFlag />,
  },
  {
    id: "ar",
    name: "عربى - AR",
    value: "ar",
    icon: <SAFlag />,
  },
];

export default function LanguageSwitcher({
  lang,
  className,
  iconClassName,
  variant = "icon",
}: {
  lang: string;
  className?: string;
  iconClassName?: string;
  variant?: "text" | "icon";
}) {
  const router = useRouter();
  const pathname = usePathname();
  const pathnameSplit = pathname.split("/");
  const newPathname: string = pathnameSplit.slice(2, pathnameSplit.length).join("/");
  const { query } = useQueryParams(pathname ?? "/");
  const options = languageMenu;
  const currentSelectedItem = lang ? options.find((o) => o.value === lang)! : options[0];
  const nextSelectedItem = currentSelectedItem.value === "en"
    ? options.find((o) => o.value === "ar")!
    : options.find((o) => o.value === "en")!;

  function handleToggle() {
    const pushPathname: string = `/${nextSelectedItem.value}/${newPathname}${query}`;
    router.push(pushPathname);
  }

  return (
    <button
      aria-label="Toggle language"
      onClick={handleToggle}
      // className={cn(
      //   "relative flex h-[34px] w-14 items-center justify-center rounded-md p-1 shadow backdrop-blur-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30 focus-visible:ring-opacity-50 hover:enabled:text-gray-1000 active:enabled:translate-y-px dark:bg-gray-100",
      //   className
      // )}
    >
      {variant === "text" ? (
        <span className="block w-full truncate text-center uppercase">
          {currentSelectedItem?.name}
        </span>
      ) : (
        <div className="flex items-center justify-center gap-2 uppercase">
          <span className={cn("h-4 w-5 shrink-0 overflow-hidden", iconClassName)}>
            {currentSelectedItem?.icon}
          </span>
        </div>
      )}
    </button>
  );
}
