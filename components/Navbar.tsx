import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 backdrop-blur-md bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-2">
                <span className="font-orbitron font-bold text-xl tracking-widest text-white">
                    FERRARI
                </span>
            </div>
            <div>
                <button className="px-6 py-2 text-sm font-bold tracking-widest uppercase transition-colors border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-black font-rajdhani">
                    Inquire
                </button>
            </div>
        </nav>
    );
}
