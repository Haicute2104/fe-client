import { Leaf } from "lucide-react";
import Link from "next/link";

function Header() {
  return (
    <header className="w-full bg-[#ACCAE1]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold font-serif tracking-wide flex items-center justify-center text-[#000]">
        <Leaf className="h-8 w-8 mr-2" />
          QBBy
        </Link>

        {/* Menu */}
        <nav>
          <ul className="flex items-center font-serif text-lg gap-6 font-medium">
            <li>
              <Link href="/" className=" transition">
                Trang chủ
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition">
                Câu chuyện QBBy
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition">
                Sản phẩm
              </Link>
            </li>
            <li>
              <Link href="/news" className="transition">
                Tin tức
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition">
                Liên hệ
              </Link>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;