
import Image from "next/image";
import type { FC } from "react";
import Link from "next/link";

export const Logo: FC = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="Bortsie Clinic Home"
    >
      <Image
        src="https://i.postimg.cc/zG9nPkgz/Generated_Image_October_13,-2025---7_12PM.gif"
        alt="Bortsie Clinic Logo"
        width={80}
        height={80}
        className="h-20 w-20"
        unoptimized
      />
      <span className="text-2xl font-bold tracking-tight text-foreground">
        Bortsie Clinic
      </span>
    </Link>
  );
};
