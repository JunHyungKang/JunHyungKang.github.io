"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, FileText, ArrowRight } from "lucide-react";
import { PostData } from "@/lib/posts";

import { Dispatch, SetStateAction } from "react";

interface CommandMenuProps {
  posts: PostData[];
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export default function CommandMenu({ posts, isOpen, setIsOpen }: CommandMenuProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.showModal();
    inputRef.current?.focus();
    return () => {
      dialog?.close();
      previousFocus?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target as HTMLElement).tagName === "INPUT" ||
          (e.target as HTMLElement).tagName === "TEXTAREA"
        ) {
          return;
        }
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setIsOpen]);

  const runCommand = (command: () => void) => {
    setIsOpen(false);
    command();
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="글 검색"
      onCancel={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
      className="fixed inset-0 z-50 m-0 h-screen max-h-none w-screen max-w-none bg-transparent open:flex items-start justify-center pt-[20vh] px-4 backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
    >

      <div className="relative w-full max-w-lg bg-[#faf8f1] border border-stone-300 rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10 animate-in fade-in zoom-in-95 duration-200">
        <Command label="Global Search" className="w-full">
          <div className="flex items-center border-b border-stone-300 px-4">
            <Search className="w-5 h-5 text-stone-600 mr-3" />
            <Command.Input
              ref={inputRef}
              placeholder="제목이나 태그로 검색"
              className="w-full h-14 bg-transparent text-stone-800 placeholder:text-stone-600 focus:outline-none text-lg"
            />
            <button type="button" aria-label="검색 닫기" onClick={() => setIsOpen(false)} className="flex items-center gap-1 text-xs text-stone-600 font-medium">
              <span className="bg-stone-200 px-1.5 py-0.5 rounded border border-stone-300">ESC</span>
            </button>
          </div>

          <Command.List className="max-h-[60vh] overflow-y-auto p-2 scroll-py-2">
            <Command.Empty className="py-6 text-center text-stone-600 text-sm">
              일치하는 글이 없습니다.
            </Command.Empty>

            {posts.length > 0 && (
              <Command.Group heading="글" className="text-xs font-medium text-stone-600 px-2 py-1.5 uppercase tracking-wider">
                {posts.map((post) => (
                  <Command.Item
                    key={post.slug}
                    value={`${post.title} ${post.tags?.join(" ")} ${post.teaser}`}
                    onSelect={() => runCommand(() => router.push(`/posts/${post.slug}`))}
                    className="flex items-center justify-between px-3 py-3 rounded-lg text-stone-800 aria-selected:bg-blue-700 aria-selected:text-white cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText className="w-4 h-4 min-w-[1rem] text-stone-600 group-aria-selected:text-blue-200" />
                      <div className="flex flex-col truncate">
                        <span className="font-medium truncate">{post.title}</span>
                        <span className="text-xs text-stone-600 group-aria-selected:text-blue-200 truncate">{post.date}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-0 group-aria-selected:opacity-100 transition-opacity" />
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            <Command.Group heading="바로가기" className="text-xs font-medium text-stone-600 px-2 py-1.5 uppercase tracking-wider mt-2">
              <Command.Item
                value="홈"
                onSelect={() => runCommand(() => router.push("/"))}
                className="flex items-center px-3 py-2.5 rounded-lg text-stone-800 aria-selected:bg-blue-700 aria-selected:text-white cursor-pointer transition-colors"
              >
                홈
              </Command.Item>
              <Command.Item
                value="소개"
                onSelect={() => runCommand(() => router.push("/about"))}
                className="flex items-center px-3 py-2.5 rounded-lg text-stone-800 aria-selected:bg-blue-700 aria-selected:text-white cursor-pointer transition-colors"
              >
                소개
              </Command.Item>
              <Command.Item
                value="프로젝트"
                onSelect={() => runCommand(() => router.push("/projects"))}
                className="flex items-center px-3 py-2.5 rounded-lg text-stone-800 aria-selected:bg-blue-700 aria-selected:text-white cursor-pointer transition-colors"
              >
                프로젝트
              </Command.Item>
            </Command.Group>
          </Command.List>

          <p className="border-t border-stone-200 px-5 py-3 text-xs text-stone-600">↑ ↓ 이동　↵ 열기　Esc 닫기</p>
        </Command>
      </div>
    </dialog>
  );
}
