import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Header: React.FC = () => {
  return (
    <header className="w-full h-15 bg-primary px-5">
      <div className="container mx-auto h-full flex items-center justify-between ">
        <div>
          <Link href="/">
            <Image width={32} height={32} src="/favicon.ico" alt="logo" />
          </Link>
        </div>
        <div className="flex items-center gap-10 text-white">
          <Link href="/">Home</Link>
          <Link href="/saved-users">Saved users</Link>
        </div>
      </div>
    </header>
  );
};
