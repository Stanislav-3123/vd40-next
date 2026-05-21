"use client";
import "react-responsive-modal/styles.css";
import clsx from "clsx";
import { PropsWithChildren, ReactNode, UIEvent, useState } from "react";
import ReactModal from "react-responsive-modal";

type ModalProps = PropsWithChildren & {
  className?: string;
  headerClass?: string;
  title?: string | ReactNode;
  open?: boolean;
  onClose?: () => void;
};

export function Modal({
  className,
  headerClass,
  title,
  open = false,
  children,
  onClose = () => {},
}: ModalProps) {
  const [isScrolled, setScrolled] = useState(false);

  function onScroll(e: UIEvent) {
    setScrolled(e.currentTarget.scrollTop > 5);
  }

  return (
    <ReactModal
      classNames={{
        overlay: "!bg-black/80",
        modalContainer: "flex !overflow-hidden",
        modal: clsx(
          "!p-0 !m-0 !mx-auto !mt-auto lg:!my-auto !flex flex-col w-screen max-h-[90vh] rounded-t-lg lg:rounded-lg !bg-back !overflow-hidden",
          className
        ),
      }}
      open={open}
      showCloseIcon={false}
      onClose={onClose}
      center
    >
      <div
        className={clsx(
          "p-8 pb-4 flex items-center justify-center transition-shadow",
          isScrolled && "shadow-modal",
          headerClass
        )}
      >
        {title}
      </div>
      <div className="px-8 pb-8 overflow-auto text-white" onScroll={onScroll}>
        {children}
      </div>
    </ReactModal>
  );
}
