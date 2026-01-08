import "/public/assets/css/plugins/bootstrap.min.css";
import "/public/assets/css/plugins/aos.css";
import "/public/assets/css/plugins/all.css";
import "/public/assets/css/plugins/nice-select.css";
import "/public/assets/css/plugins/barfiller.css";

import "/public/assets/css/style.css";

import type { Metadata } from "next";
import { Figtree } from "next/font/google";

const figtree = Figtree({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Dr Sabina Aggarwal- Ultratech Dental Clinic",
    description: "Ultratech Dental Clinic – Advanced Care. Confident Smiles. Located in the heart of Sarita Vihar, New Delhi, Ultratech Dental Clinic is your one-stop destination for comprehensive and affordable dental care",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${figtree.className}`}>{children}</body>
        </html>
    );
}
