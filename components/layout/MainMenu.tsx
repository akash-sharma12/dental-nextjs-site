"use client";
import Link from "next/link";

export default function MainMenu() {
    return (
        <ul>
            <li className="has-dropdown">
                <Link href="#">
                    Home
                </Link>
            </li>
            <li>
                <Link href="/about">About us</Link>
            </li>
            <li className="has-dropdown">
                <Link href="/service">
                    Services
                    <span>
                        <i className="fa-regular fa-angle-down" />
                    </span>
                </Link>
                <ul className="sub-menu">
                    <li><Link href="/tooth-colored-fillings">Tooth-Colored Fillings</Link></li>
                    <li><Link href="/extractions">Extractions</Link></li>
                    <li><Link href="/specialty-treatments">Specialty Treatments</Link></li>
                    <li><Link href="/teeth-whitening">Teeth Whitening</Link></li>
                    <li><Link href="/veneers">Veneers</Link></li>
                    <li><Link href="/smile-makeovers">Smile Makeovers</Link></li>
                    <li><Link href="/braces-metal-ceramic">Braces (Metal & Ceramic)</Link></li>
                    <li><Link href="/clear-aligners-invisalign">Clear Aligners (Invisalign)</Link></li>
                    <li><Link href="/dental-implants">Single or Full-Mouth Implants</Link></li>
                    <li><Link href="/bone-grafting">Bone Grafting</Link></li>
                    <li><Link href="/root-canal-therapy">Root Canal Therapy</Link></li>
                    <li><Link href="/root-canal-retreatment">Re-treatment of Root Canals</Link></li>
                    <li><Link href="/scaling">Scaling</Link></li>
                    <li><Link href="/gummy-smile-treatment">Treatment for Gummy Smile</Link></li>
                    <li><Link href="/gum-depigmentation">Depigmentation of Gums</Link></li>
                    <li><Link href="/laser-gum-treatment">Laser Treatment for Gums</Link></li>
                    <li><Link href="/restricted-mouth-opening-treatment">Restricted Mouth Opening Treatment</Link></li>
                    <li><Link href="/crowns-bridges">Crowns & Bridges</Link></li>
                    <li><Link href="/dentures">Partial & Complete Dentures</Link></li>
                    <li><Link href="/child-friendly-dental-care">Child-Friendly Checkups</Link></li>
                    <li><Link href="/habit-breaking-appliances">Habit-Breaking Appliances</Link></li>
                    <li><Link href="/wisdom-tooth-removal">Wisdom Tooth Removal</Link></li>
                    <li><Link href="/minor-oral-surgery">Minor Surgical Procedures</Link></li>
                    <li><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>

                </ul>

            </li>
            <li className="has-dropdown">
                <Link href="/blog">
                    Blogs
                </Link>
            </li>
            <li>
                <Link href="/contact">Contact</Link>
            </li>
        </ul>
    );
}
