import Link from "next/link";

export default function Section1() {
    return (
        <section className="vl-service-details pt-100 pb-70">
            <div className="container">
                <div className="row">

                    {/* LEFT SIDEBAR – SERVICE NAVIGATION */}
                    <div className="col-lg-3 col-md-12 mb-30">
                        <div className="service-sidebar">
                            <h4 className="sidebar-title">Our Services</h4>
                            <ul className="service-list">
                                <li>
                                    <Link href="/tooth-colored-fillings">Tooth Colored Fillings</Link>
                                </li>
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
                                <li className="active"><Link href="/laser-gum-treatment">Laser Treatment for Gums</Link></li>
                                <li><Link href="/restricted-mouth-opening-treatment">Restricted Mouth Opening Treatment</Link></li>
                                <li><Link href="/crowns-bridges">Crowns & Bridges</Link></li>
                                <li><Link href="/dentures">Partial & Complete Dentures</Link></li>
                                <li><Link href="/child-friendly-dental-care">Child-Friendly Checkups</Link></li>
                                <li><Link href="/habit-breaking-appliances">Habit-Breaking Appliances</Link></li>
                                <li><Link href="/wisdom-tooth-removal">Wisdom Tooth Removal</Link></li>
                                <li><Link href="/minor-oral-surgery">Minor Surgical Procedures</Link></li>
                                <li><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/laser-gum-treatment.jpg"
                                alt="Laser Gum Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Laser Treatments for Gums</h2>

                            <p>
                                Laser Treatments for Gums are advanced dental procedures that use precise laser technology to treat various gum issues, including gum disease, gum reshaping, and tissue regeneration. These treatments offer a minimally invasive alternative to traditional surgical methods.
                            </p>

                            <p>
                                Unlike conventional gum procedures, laser treatments reduce bleeding, discomfort, and healing time. They can be used for treating periodontal disease, correcting gum overgrowth, removing infected tissue, and enhancing overall gum health.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, all laser treatments are performed using state-of-the-art dental lasers that provide accurate, safe, and effective care. The procedure is designed to maximize patient comfort while promoting faster recovery.
                            </p>

                            <p>
                                All laser gum procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, hygienic, and optimal outcomes. Her expertise in laser dentistry ensures precise treatment and long-lasting gum health.
                            </p>

                            <h4>Benefits of Laser Treatments for Gums</h4>
                            <ul>
                                <li>Minimally invasive and precise</li>
                                <li>Reduces bleeding and discomfort</li>
                                <li>Faster healing and recovery</li>
                                <li>Treats gum disease effectively</li>
                                <li>Improves gum health and aesthetics</li>
                                <li>Safe and efficient procedure</li>
                            </ul>

                            <h4>Procedure for Laser Gum Treatments</h4>
                            <p>
                                The procedure begins with a thorough evaluation of gum health. The laser is then used to remove diseased tissue, reshape gums, or stimulate regeneration as needed. Laser energy promotes faster healing, reduces infection risk, and preserves healthy tissue.
                            </p>

                            <h4>Who Needs Laser Treatments for Gums?</h4>
                            <p>
                                Laser gum treatments are recommended for patients with gum disease, gum overgrowth, or other soft tissue issues who seek minimally invasive and effective solutions. They are also ideal for patients looking for faster recovery and precise cosmetic improvements.
                            </p>

                            <p>
                                After assessing your gum condition,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized laser treatment plan and provide guidance on post-treatment care to ensure long-lasting gum health and a confident smile.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
