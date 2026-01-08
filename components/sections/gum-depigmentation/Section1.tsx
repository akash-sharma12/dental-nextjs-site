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
                                <li className="active"><Link href="/gum-depigmentation">Depigmentation of Gums</Link></li>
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
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/gum-depigmentation.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Gum Depigmentation</h2>

                            <p>
                                Gum Depigmentation is a cosmetic dental procedure designed to remove dark or uneven pigmentation from the gums, giving them a uniform pink and healthy appearance. It enhances smile aesthetics and boosts overall confidence.
                            </p>

                            <p>
                                Unlike regular dental cleaning, gum depigmentation specifically targets melanin-rich areas in the gum tissue. The treatment can be performed using laser therapy or surgical techniques to ensure safe and precise removal of pigmentation.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, gum depigmentation is performed using advanced dental lasers to minimize discomfort, promote faster healing, and achieve natural-looking results.
                            </p>

                            <p>
                                All gum depigmentation procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, hygienic, and aesthetically pleasing outcomes. Her focus on cosmetic dentistry ensures patients leave with healthier, more attractive gums.
                            </p>

                            <h4>Benefits of Gum Depigmentation</h4>
                            <ul>
                                <li>Removes dark or uneven gum pigmentation</li>
                                <li>Enhances overall smile aesthetics</li>
                                <li>Improves gum health and appearance</li>
                                <li>Minimally invasive procedure</li>
                                <li>Quick healing and long-lasting results</li>
                                <li>Boosts self-confidence</li>
                            </ul>

                            <h4>Procedure for Gum Depigmentation</h4>
                            <p>
                                The procedure starts with a detailed examination of the gums to identify pigmented areas. Laser or surgical techniques are then used to remove the pigmentation, allowing the underlying healthy tissue to appear. Post-procedure care ensures proper healing and maintains uniform gum color.
                            </p>

                            <h4>Who Needs Gum Depigmentation?</h4>
                            <p>
                                Gum depigmentation is recommended for individuals with dark or uneven gums who wish to improve the aesthetics of their smile. It is suitable for patients seeking cosmetic enhancement with minimal discomfort and lasting results.
                            </p>

                            <p>
                                After evaluating your gum health,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend a personalized treatment plan and provide guidance on post-treatment care to ensure optimal healing and a confident, radiant smile.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
