import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Privacy = () => {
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
                <ShieldCheck className="w-4 h-4" />
                Privacy Policy
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
                Knowbots Learning Management System (LMS)
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Effective Date: 01 April 2025. Last Updated: 27 July 2026.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl space-y-8">
            <ScrollReveal>
              <div className="p-8 rounded-3xl bg-grey-light border border-border space-y-8">
                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Introduction</h2>
                  <p>
                    Welcome to Knowbots Learning Management System (Knowbots LMS), developed and maintained by Pheme Software Pvt. Ltd. We value your privacy and are committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, how we protect it, and your rights regarding your personal information while using the Knowbots LMS mobile application and website.
                  </p>
                  <p>By accessing or using Knowbots LMS, you agree to the terms of this Privacy Policy.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">About Knowbots LMS</h2>
                  <p>
                    Knowbots LMS is an educational platform designed for universities, colleges, schools, faculty members, students, and corporate learners. The platform provides:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Online learning</li>
                    <li>Digital course management</li>
                    <li>Assessments</li>
                    <li>AI-powered learning assistance</li>
                    <li>Live classes</li>
                    <li>Assignment submission</li>
                    <li>Student progress tracking</li>
                    <li>Certificates</li>
                  </ul>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Information We Collect</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
                      <p>We may collect:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Full Name</li>
                        <li>Email Address</li>
                        <li>Phone Number (optional)</li>
                        <li>Profile Photograph (optional)</li>
                        <li>Student ID</li>
                        <li>Faculty ID</li>
                        <li>Institution Name</li>
                        <li>Department</li>
                        <li>Username</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">Educational Information</h3>
                      <p>To provide learning services we collect:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Course enrollments</li>
                        <li>Learning progress</li>
                        <li>Quiz attempts</li>
                        <li>Assignment submissions</li>
                        <li>Examination results</li>
                        <li>Attendance</li>
                        <li>Certificates</li>
                        <li>Learning history</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">AI Assistant Information</h3>
                      <p>If you use the AI Assistant inside Knowbots LMS, we may collect:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Questions submitted to the AI</li>
                        <li>Chat history</li>
                        <li>AI-generated responses</li>
                        <li>Feedback provided on AI responses</li>
                      </ul>
                      <p>AI interactions are processed solely to provide educational assistance and improve the learning experience.</p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">Technical Information</h3>
                      <p>The application may automatically collect:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Device model</li>
                        <li>Android version</li>
                        <li>Device identifier (where applicable)</li>
                        <li>IP address</li>
                        <li>Operating system</li>
                        <li>App version</li>
                        <li>Crash reports</li>
                        <li>Network information</li>
                        <li>Log files</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">How We Use Your Information</h2>
                  <p>We use your information to:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Create and manage user accounts</li>
                    <li>Authenticate users</li>
                    <li>Deliver online courses</li>
                    <li>Conduct online examinations</li>
                    <li>Provide AI-based educational assistance</li>
                    <li>Track academic progress</li>
                    <li>Generate certificates</li>
                    <li>Send notifications</li>
                    <li>Provide customer support</li>
                    <li>Improve platform performance</li>
                    <li>Detect misuse, fraud, or security threats</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">AI Features</h2>
                  <p>
                    Knowbots LMS includes Artificial Intelligence (AI) features to enhance learning. The AI assistant may answer academic questions, explain concepts, provide learning recommendations, and assist students during study.
                  </p>
                  <p>
                    Information submitted to AI features is used only to generate educational responses and improve service quality. We do not use AI conversations for advertising or sell AI interaction data.
                  </p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Information Sharing</h2>
                  <p>We do not sell your personal information. We may share limited information with trusted service providers only when necessary to provide platform services.</p>
                  <p>Examples include:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Cloud hosting providers</li>
                    <li>Authentication providers</li>
                    <li>Email service providers</li>
                    <li>Push notification providers</li>
                    <li>AI service providers</li>
                    <li>Video conferencing providers (such as Microsoft Teams or Zoom, when used)</li>
                    <li>Analytics providers</li>
                  </ul>
                  <p>All third parties are required to maintain appropriate security and confidentiality.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Device Permissions</h2>
                  <p>Knowbots LMS requests only the permissions necessary to provide its services.</p>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Camera</h3>
                      <p>Used for:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Profile photographs</li>
                        <li>Online proctored examinations</li>
                        <li>Identity verification</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Microphone</h3>
                      <p>Used for:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Live classes</li>
                        <li>Oral assessments</li>
                        <li>Online proctoring</li>
                        <li>Voice communication</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Storage / Photos</h3>
                      <p>Used for:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Uploading assignments</li>
                        <li>Uploading documents</li>
                        <li>Downloading certificates</li>
                        <li>Downloading course materials</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
                      <p>Used to send:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Course updates</li>
                        <li>Assignment reminders</li>
                        <li>Examination alerts</li>
                        <li>Live class reminders</li>
                        <li>Important announcements</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Internet</h3>
                      <p>Required for:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Course access</li>
                        <li>AI services</li>
                        <li>Live classes</li>
                        <li>Assessments</li>
                        <li>Synchronization</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Data Security</h2>
                  <p>We implement industry-standard security measures including HTTPS encryption, secure authentication, role-based access control, encrypted communication, activity logging, regular security monitoring, and access restrictions.</p>
                  <p>Although we strive to protect your information, no internet transmission method is completely secure.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Data Retention</h2>
                  <p>We retain information only for as long as necessary to provide educational services, maintain academic records, meet contractual obligations, and comply with applicable laws.</p>
                  <p>Data is securely deleted or anonymized when it is no longer required.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Account Deletion &amp; Data Deletion</h2>
                  <p>Users have the right to request deletion of their account and personal data.</p>
                  <p className="font-medium text-foreground">How to Request Account Deletion</p>
                  <p>You may request deletion by:</p>
                  <p>Email</p>
                  <p>techsupport@phemesoft.com</p>
                  <p>Please include:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Registered Email Address</li>
                    <li>Institution Name</li>
                    <li>Username or Student ID</li>
                    <li>Reason (optional)</li>
                  </ul>
                  <p>After verification, we will process your request within 15 business days, unless we are required by law or institutional policies to retain certain records.</p>
                  <p>Some academic records such as examination results or certificates may be retained where required by universities or applicable regulations.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Your Rights</h2>
                  <p>Depending on applicable laws, you may have the right to access your information, update inaccurate information, request deletion, withdraw consent where applicable, request a copy of your personal data, and object to certain processing activities.</p>
                  <p>Requests can be submitted through the contact details below.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Children's Privacy</h2>
                  <p>Knowbots LMS is intended for educational institutions. Where applicable, institutions or parents/guardians are responsible for providing any required consent for minors.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Cookies and Analytics</h2>
                  <p>The website and application may use cookies and analytics technologies to improve performance, enhance user experience, measure usage, and identify technical issues.</p>
                  <p>These technologies are not used to sell or advertise based on personal information.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Third-Party Services</h2>
                  <p>Knowbots LMS may integrate with Microsoft Teams, Zoom, Google Firebase, cloud hosting providers, AI service providers, and email service providers. These services operate under their own privacy policies.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Changes to this Privacy Policy</h2>
                  <p>We may update this Privacy Policy periodically. Any changes will be published on this page together with the updated revision date.</p>
                  <p>Continued use of the application after changes are published constitutes acceptance of the revised Privacy Policy.</p>
                </section>

                <section className="space-y-3 text-muted-foreground leading-relaxed">
                  <h2 className="text-2xl font-heading font-bold text-foreground">Contact Us</h2>
                  <div className="space-y-1">
                    <p>Pheme Software Pvt. Ltd.</p>
                    <p>Website: https://phemesoft.com</p>
                    <p>Support Email: techsupport@phemesoft.com</p>
                  </div>
                </section>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
