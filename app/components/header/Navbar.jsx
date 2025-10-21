import Link from "next/link";

export default function Navbar ({ navbar }) {
    return (
        <nav className="navbar">
            {navbar.map(item => (
                <Link key={item.id} href={item.route}>
                    {item.text}
                </Link>
            ))}
        </nav>
    )
}
