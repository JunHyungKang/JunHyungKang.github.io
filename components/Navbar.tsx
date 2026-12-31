"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import type { PostData } from "@/lib/posts";
import CommandMenu from "./CommandMenu";

const links = [
  ["/posts", "글"],
  ["/topics", "주제"],
  ["/projects", "프로젝트"],
  ["/about", "소개"],
];

export default function Navbar({ posts }: { posts: PostData[] }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  function openSearch() {
    setMenu(false);
    setSearch(true);
  }

  return (
    <>
      <CommandMenu posts={posts} isOpen={search} setIsOpen={setSearch} />
      <header className="masthead">
        <nav className="wrap navigation" aria-label="주 메뉴" onKeyDown={e => {
          if (e.key === 'Escape') setMenu(false);
        }}>
          <Link href="/" className="signature" aria-label="Junhyung Kang 홈" onClick={() => setMenu(false)}>
            <span aria-hidden="true" className="mark" />
            {path !== '/' && 'Junhyung Kang'}
          </Link>
          <div id="sections" className={menu ? 'sections expanded' : 'sections'}>
            {links.map(([url, label]) => (
              <Link key={url} href={url} onClick={() => setMenu(false)}
                aria-current={path === url ? 'page' : path.startsWith(url + '/') ? 'location' : undefined}>
                {label}
              </Link>
            ))}
          </div>
          <button className="desktop-search" onClick={openSearch} aria-label="검색 ⌘ K">
            <Search size={17} />검색 <kbd>⌘ K</kbd>
          </button>
          <button className="mobile-action" aria-label="글 검색" onClick={openSearch}><Search size={20} /></button>
          <button className="mobile-action" aria-controls="sections" aria-expanded={menu}
            aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </nav>
      </header>
    </>
  );
}
