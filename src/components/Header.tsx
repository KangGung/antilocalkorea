import Link from "next/link";
import { User } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-md items-center justify-between px-4">
                <Link href="/" className="text-xl font-bold text-brand-primary">
                    Local Korea
                </Link>
                <Link
                    href="/profile"
                    className="flex items-center justify-center rounded-full bg-brand-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
                >
                    <User className="mr-2 h-4 w-4" />
                    Profile
                </Link>
            </div>
        </header>
    );
}
