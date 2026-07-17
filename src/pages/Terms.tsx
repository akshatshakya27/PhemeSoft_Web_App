import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-pattern opacity-30" />
          <div className="container-custom relative z-10">
            <ScrollReveal>
              <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-foreground/90 mb-6">
                <FileText className="w-4 h-4" />
                Terms of Service
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
                Terms of Service
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                These terms govern your access to the platform, content, and related services.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl space-y-8">
            <ScrollReveal>
              <div className="p-8 rounded-3xl bg-grey-light border border-border space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Terms of Service</h2>
                  <p className="text-muted-foreground leading-relaxed">Effective Date: 01-04-2025</p>
                  <p className="text-muted-foreground leading-relaxed">Last Updated: 08-05-2025</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service are a legally binding agreement between you and Pheme Software Private Limited governing your use of the Knowbots Learning Management System and related services.
                </p>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h3>
                    <p>By registering, accessing, or using our services, you confirm that you have read, understood, and agreed to be bound by these Terms and our Privacy Policy. If you do not agree, you must not use the Platform.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">2. Definitions</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><span className="font-medium text-foreground">Platform</span> refers to the Knowbots LMS, including its website, mobile application, content, and services.</li>
                      <li><span className="font-medium text-foreground">Content</span> includes but is not limited to videos, text, graphics, software, documents, courses, quizzes, and discussion forums.</li>
                      <li><span className="font-medium text-foreground">User</span> refers to any individual or entity using the Platform, whether as a student, instructor, institution, or enterprise client.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">3. Eligibility</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>You must be at least 18 years old, or the legal age of majority in your jurisdiction.</li>
                      <li>You must have the legal capacity to enter into binding agreements.</li>
                      <li>If registering on behalf of an entity, you must have the authority to bind that entity.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">4. Account Registration and Security</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>You must register an account to access most features.</li>
                      <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
                      <li>You agree to provide accurate, complete, and updated information.</li>
                      <li>You will not create more than one account unless expressly permitted.</li>
                      <li>You are solely responsible for all activities under your account.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">5. License to Use</h3>
                    <p>Phemesoft grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Platform for personal or organizational learning purposes.</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Reverse engineer or decompile any software.</li>
                      <li>Circumvent access controls.</li>
                      <li>Sell, resell, or commercialize Platform content.</li>
                      <li>Use content outside permitted scope, such as redistribution.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">6. Use of Platform</h3>
                    <p>You agree to use the Platform only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Violate any applicable law or regulation.</li>
                      <li>Infringe the rights of any third party.</li>
                      <li>Attempt to gain unauthorized access to other users’ accounts.</li>
                      <li>Use the Platform to distribute spam or malicious software.</li>
                      <li>Use the Platform for illegal or unethical purposes.</li>
                      <li>Harass, abuse, or harm others.</li>
                      <li>Post false, defamatory, or infringing content.</li>
                      <li>Use bots or automated tools to scrape data.</li>
                    </ul>
                    <p>Phemesoft reserves the right to suspend or terminate your access for violations.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">7. Course Enrollment and Access</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Upon enrollment, you receive a limited license to access the course content for the duration specified.</li>
                      <li>Phemesoft may archive or remove content after course expiry.</li>
                      <li>You may not share your login or content access with others.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">8. User-Generated Content</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Users may upload, post, or share content, including assignments, messages, or comments.</li>
                      <li>You retain ownership of your content, but grant us a non-exclusive, royalty-free license to use, display, and distribute such content on the Platform.</li>
                      <li>We reserve the right to remove any content that violates our policies.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">9. Payments and Refunds</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>All payments must be made in INR or as specified.</li>
                      <li>Some features or courses may require payment.</li>
                      <li>GST and applicable taxes are included unless stated otherwise.</li>
                      <li>Refunds are governed by our Refund Policy, available on the Platform.</li>
                      <li>No refunds are issued after course content has been materially accessed, such as more than 20% completion.</li>
                      <li>All fees are non-refundable unless otherwise stated.</li>
                      <li>We use secure third-party payment processors and do not store your payment details.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">10. Content Ownership and Intellectual Property</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>All Platform content is the property of Phemesoft or its licensors and protected under applicable copyright, trademark, and IP laws.</li>
                      <li>You retain ownership of your User-Generated Content, but grant Phemesoft a worldwide, royalty-free, sublicensable license to use, store, display, and reproduce it in connection with the Platform.</li>
                      <li>You may access course content for personal learning use only.</li>
                      <li>You may not copy, distribute, or exploit any content without prior written permission.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">11. Accessibility and Accommodations</h3>
                    <p>We strive to make the Platform accessible to users with disabilities. If you require specific accommodations, please contact our support team at [Insert Support Email].</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">12. Data Protection and Privacy</h3>
                    <p>Your data is processed in accordance with our Privacy Policy.</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>We comply with applicable Indian laws, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.</li>
                      <li>We implement reasonable physical, electronic, and administrative safeguards.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">13. Third-Party Services and Links</h3>
                    <p>The Platform may contain links or integrations with third-party tools. Phemesoft is not responsible for the content or functionality of third-party websites or services. Use of third-party services is at your own risk.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">14. Warranty Disclaimer</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>The Platform and content are provided as is without warranties of any kind.</li>
                      <li>Phemesoft disclaims all warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.</li>
                      <li>We do not guarantee uninterrupted or error-free access.</li>
                      <li>We are not liable for any loss of data or learning outcomes.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">15. Limitation of Liability</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Phemesoft is not liable for any indirect, incidental, special, punitive, or consequential damages.</li>
                      <li>Total liability shall not exceed the amount paid by you to Phemesoft in the preceding 12 months.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">16. Indemnification</h3>
                    <p>You agree to indemnify, defend, and hold harmless Phemesoft and its officers, directors, employees, and affiliates from any claims, damages, or losses resulting from your use of the Platform, your violation of these Terms, or your violation of any third-party rights.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">17. Termination</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>You may terminate your account at any time.</li>
                      <li>Upon termination, your rights to access the Platform and content immediately cease.</li>
                      <li>We reserve the right to suspend or terminate your account if you breach these Terms or use the Platform in a manner that may harm others or our reputation.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">18. Changes to the Platform or Terms</h3>
                    <p>Phemesoft may modify these Terms or the Platform at any time. Material changes will be notified via email or Platform notice. Continued use after changes means you accept the updated Terms.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">19. DMCA and Copyright Infringement</h3>
                    <p>If you believe that your copyrighted work has been used in a way that constitutes copyright infringement, notify us at [Insert DMCA Email] with all relevant details. We comply with takedown procedures as per applicable Indian IP law.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">20. Governing Law and Jurisdiction</h3>
                    <p>These Terms are governed by the laws of India, and any dispute shall be subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka, India.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">21. Force Majeure</h3>
                    <p>Phemesoft shall not be liable for failure to perform due to circumstances beyond its control, including but not limited to acts of God, natural disasters, war, terrorism, cyberattacks, government restrictions, or internet service disruptions.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">22. Miscellaneous</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>These Terms constitute the entire agreement between you and Phemesoft.</li>
                      <li>If any provision is found unenforceable, the remainder remains in effect.</li>
                      <li>Failure to enforce any right shall not constitute a waiver.</li>
                      <li>You may not assign your rights; Phemesoft may assign its rights without restriction.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">23. Contact Information</h3>
                    <p>For any queries or concerns, contact Phemesoft Private Limited, #577, 1st floor, 11th main, 5th block, Jayanagar, Bangalore - 560041, Karnataka, India. Email: info@phemesoft.com. Phone: 080-41400440. Website: www.phemesoft.com.</p>
                  </section>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;