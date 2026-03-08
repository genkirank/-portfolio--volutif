import { Syne } from "next/font/google";
import "../app/globals.css"; // Indispensable pour charger Tailwind CSS

const syne = Syne({
    subsets: ["latin"],
    weight: ["400", "700", "800"],
});

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
            <body className={syne.className}>
                {children}
            </body>
        </html>
    );
}