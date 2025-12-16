"use client";

import { ActionIcon } from "rizzui";
import { useTheme } from 'next-themes';
import cn from "@utils/class-names";
import { PiSunBold, PiMoonBold } from "react-icons/pi";

export default function SettingsButton({
  className,
}: {
  className?: string;
}) {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ActionIcon
      aria-label="Toggle Theme"
      variant="text"
      // className={cn(
      //   "relative h-[34px] w-[34px] shadow backdrop-blur-md dark:bg-gray-100 md:h-9 md:w-9",
      //   className
      // )}
      onClick={toggleTheme}
    >
      {theme === 'dark' ? (
        <PiMoonBold className="h-[18px] w-[18px]" />        
      ) : (
        <PiSunBold className="h-[18px] w-[18px]" />
      )}
    </ActionIcon>
  );
}
