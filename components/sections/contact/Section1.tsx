import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*================= Contact section Start =================*/}
            <section className="vl-contact-inner pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-contact-form-iner">
                                <h4 className="title">Book an Appointment</h4>
                                <p className="para pt-16 pb-22">Our response time is within 30 minutes during business hours. We'll reply via WhatsApp.</p>
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        const form = e.target as HTMLFormElement;
                                        const firstName = (form.elements.namedItem("firstName") as HTMLInputElement).value.trim();
                                        const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
                                        const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
                                        const service = (form.elements.namedItem("service") as HTMLSelectElement).selectedOptions[0].textContent || "Selected Service";
                                        const doctor = (form.elements.namedItem("doctor") as HTMLSelectElement).selectedOptions[0].textContent || "Dr. Sabina Aggarwal";
                                        const date = (form.elements.namedItem("date") as HTMLInputElement).value;
                                        const message = (form.elements.namedItem("msg") as HTMLTextAreaElement).value.trim();

                                        if (!firstName || !phone || !email || !service || !date) {
                                            alert("Please fill in all required fields.");
                                            return;
                                        }

                                        const whatsappMessage = `Hello Ultratech Dental Clinic,%0A%0AI'd like to book an appointment:%0A%0AName: ${firstName}%0APhone: ${phone}%0AEmail: ${email}%0AService: ${service}%0ADoctor: ${doctor}%0APreferred Date: ${date}%0AMessage: ${message || "None"}`;

                                        window.open(`https://wa.me/919811355408?text=${whatsappMessage}`, "_blank");
                                    }}
                                >
                                    <div className="vl-conatct-iner-form">
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <input className="mb-20" name="firstName" type="text" placeholder="First Name *" required />
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" name="phone" type="tel" placeholder="Phone Number *" required />
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" name="email" type="email" placeholder="Email Address *" required />
                                            </div>
                                            <div className="col-lg-6">
                                                <select className="mb-20 nice-select wide vl-service-select-iner" name="service" required>
                                                    <option value="" disabled selected>Select Service Type *</option>
                                                    <option>Preventive Care</option>
                                                    <option>Restorative Dentistry</option>
                                                    <option>Cosmetic Dentistry</option>
                                                    <option>Orthodontics</option>
                                                    <option>Oral Surgery</option>
                                                    <option>Dental Implants</option>
                                                    <option>Teeth Whitening</option>
                                                    <option>Root Canal Treatment</option>
                                                </select>
                                            </div>
                                            <div className="col-lg-6">
                                                <select className="mb-20 nice-select wide vl-service-select-iner" name="doctor">
                                                    <option value="" disabled selected>Select Doctor</option>
                                                    <option>Dr. Sabina Aggarwal</option>
                                                </select>
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" name="date" type="date" required />
                                            </div>
                                            <div className="col-lg-12">
                                                <textarea name="msg" id="msg" rows={4} placeholder="Additional Message (Optional)" />
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="vl-cmt-btn mt-24">
                                                    <button type="submit" className="vl-btn-primary">
                                                        Book via WhatsApp
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div className="vl-con-thum-iner ml-30">
                                <img
                                    className="w-100 br-8"
                                    src="https://content.jdmagicbox.com/quickquotes/listicle/listicle_1723014529565_sbo11_740x493.jpg"
                                    alt="Dr. Sabina Aggarwal at Ultratech Dental Clinic"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row mt-18 pb-10">
                        <div className="col-lg-4 col-md-6 mb-30">
                            {/* single icon box */}
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.1.svg" alt="Location icon" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h5 className="title">Visit Us</h5>
                                    <p className="mb-0">
                                        Ultratech Dental Clinic<br />
                                        G Block, 36, Sarita Vihar,<br />
                                        New Delhi, 110076
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            {/* single icon box */}
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.2.svg" alt="Phone icon" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h5 className="title">Call or WhatsApp</h5>
                                    <Link href="tel:+919811355408">+91 98113 55408</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            {/* single icon box */}
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.3.svg" alt="Email icon" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h5 className="title">Book Appointment</h5>
                                    <p className="mb-0">Use the form above or WhatsApp us directly for quick booking with Dr. Sabina Aggarwal.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Contact section End =================*/}
            {/* map start */}
            <div className="vl-map-area pb-100">
                <div className="container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.2667837194244!2d77.29191532456876!3d28.531699838654184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6aee7915bd3%3A0x2a69adf0f4abbd65!2sDr%20Sabina%20Aggarwal-%20Ultratech%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1767863076978!5m2!1sen!2sin" className="vl-maps" />
                </div>
            </div>
        </>
    );
}
