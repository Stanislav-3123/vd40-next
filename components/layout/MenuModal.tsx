"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Modal } from "../shared";
import logoM from "./../../assets/VD40 Bubble.png"
import tgM from "./../../assets/telegram.png"

type MenuModalProps = {
  open: boolean;
  nav: { title: string; link: string }[];
  onClose: () => void;
};

export function MenuModal({ open, nav, onClose }: MenuModalProps) {
  // const pathName = usePathname();
  // const lang = pathName.split("/")[1];
  return (
    <Modal
      open={open}
      title={
        <Image
          src={logoM}
          alt="logo"
          width={120}
          height={32}
        />
      }
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        <ul>
          {nav.map(({ title, link }) => (
            <li key={title} className="flex">
              <Link
                className="w-full py-4 rounded-sm text-center font-bold"
                href={link}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="flex gap-2 items-center justify-center p-4 pl-6 rounded bg-accent shadow-button font-bold leading-normal text-dark"
          href="https://t.me/vd40_team"
        >
          Write to us
          <Image
            src={tgM}
            alt="tg"
            width={24}
            height={24}
          />
        </Link>
      </div>
    </Modal>
  );
}

