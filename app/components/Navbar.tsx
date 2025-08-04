import { Linden_Hill } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import React from "react";
const list = [
  {
    id: 1,
    name: "Founder",
    href: "/",
  },
  {
    id: 2,
    name: "Guide",
    href: "/",
  },
  {
    id: 3,
    name: "Pricing",
    href: "/",
  },
  {
    id: 4,
    name: "Log in",
    href: "/",
  },
];

export const Navbar = () => {
  return (
    <div className="flex w-full items-center justify-between px-4 mb-12">
      <Link href={"/"}>
        <Image
          src={"./logo.svg"}
          alt="logo"
          width={"50"}
          height={"50"}
          draggable="false"
        />
      </Link>
      <div className="flex items-center gap-8">
        {list.map((el) => (
          <Link
            href={el.href}
            key={el.id}
            className="cursor-pointer font-medium text-black transition duration-200 hover:text-neutral-600"
          >
            {el.name}
          </Link>
        ))}
        <button className="cursor-pointer rounded-lg bg-[#2162C6] px-2 py-1 font-bold tracking-tight text-white shadow-lg shadow-black/20 text-shadow-md hover:bg-blue-600">
          Start free trial
        </button>
      </div>
    </div>
  );
};
