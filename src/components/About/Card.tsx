"use client";
import Link from "next/link";
import React from "react";
import { buildWaLink } from "@/lib/whatsapp";

interface CardProps {
  title: string;
  message: string;
  whatsappNumber?: string | null;
  withDivider?: boolean;
}

const Card = ({ title, message, whatsappNumber, withDivider }: CardProps) => {
  return (
    <div
      className={`flex flex-col gap-5 px-4 py-10 sm:px-8 sm:py-14 ${
        withDivider ? "border-t-2 border-eva-text/[0.22] sm:border-l-2 sm:border-t-0" : ""
      }`}
    >
      <h3 className="m-0 font-sequel text-3xl font-bold text-eva-text sm:text-4xl">
        {title}
      </h3>
      <Link
        href={buildWaLink(message, whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex w-full max-w-[360px] items-center justify-between bg-eva-accent px-4 py-4 text-sm font-semibold text-[#201e1d] transition-colors hover:bg-eva-accent-400"
      >
        <span>{title}</span>
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
};

export default Card;
