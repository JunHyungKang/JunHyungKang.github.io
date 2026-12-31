import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="wrap colophon">
      <span>© {new Date().getFullYear()} Junhyung Kang</span>
      <Link href="/editorial-policy">편집 원칙</Link>
      <Link href="/privacy-policy">개인정보처리방침</Link>
      <Link href="/terms-of-service">이용약관</Link>
      <a href="https://github.com/JunHyungKang">GitHub</a>
      <a href="https://www.linkedin.com/in/junhyung-kang-071605106/">LinkedIn</a>
      <a href="/feed.xml">RSS</a>
    </footer>
  );
}
