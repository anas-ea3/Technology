import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * SEO metadata for the Terms of Service page.
 * Provides legal terms information for search engines.
 */
export const metadata: Metadata = {
  title: "Terms of Service | HR Software Agreement | RadixHR",
  description:
    "RadixHR Terms of Service. Read our terms and conditions for using our HR and payroll software platform.",
  keywords: [
    "RadixHR terms",
    "HR software terms of service",
    "RadixHR agreement",
    "HR platform terms",
  ],
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | HR Software Agreement | RadixHR",
    description:
      "RadixHR Terms of Service. Read our terms and conditions for using our HR and payroll software platform.",
    type: "website",
    url: "https://radixhr.com/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | HR Software Agreement | RadixHR",
    description:
      "RadixHR Terms of Service. Read our terms and conditions for using our HR and payroll software platform.",
  },
};

/**
 * Terms of Service page component.
 */
export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-6">
          {/* Header */}
          <div className="mb-12">
            <p className="mb-2 text-sm font-medium text-[#703a95]">
              Effective Date: May 01, 2023
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900">
              Terms of Service
            </h1>
            <p className="text-zinc-600">
              Website Covered: www.radixhr.com & www.radixhr.app
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-lg prose-h3:mt-6 prose-p:text-zinc-600 prose-li:text-zinc-600">
            <div className="rounded-xl bg-zinc-50 p-6 mb-8">
              <p className="text-sm text-zinc-600 !mt-0 !mb-0">
                <strong>THE AGREEMENT:</strong> The use of this website and services on this website provided by Radix-HR (hereinafter referred to as &quot;Owner&quot;) are subject to the following Terms & Conditions (hereinafter the &quot;Terms of Service&quot;), all parts and sub-parts of which are specifically incorporated by reference here. Following are the Terms of Service governing your use of www.radixhr.com & www.radixhr.app (the &quot;Website&quot;), all pages on the Website and any services provided by or on this Website (&quot;Services&quot;).
              </p>
            </div>

            <p>
              By accessing either directly or through a hyperlink, the Website, and/or purchasing something from us, you engage in our &quot;Service&quot; and agree to be bound by the Terms of Service including those additional terms and conditions and policies referenced herein and/or available by hyperlink. These Terms of Service apply to all users of the site, including without limitation vendors, buyers, customers, merchants, browsers and/or contributors of content.
            </p>

            <h2>1) Definitions</h2>
            <p>The parties referred to in these Terms of Service shall be defined as follows:</p>
            <p>
              <strong>a) Owner, Us, We:</strong> The Owner, as the creator, operator, and publisher of the Website, makes the Website, and certain Services on it, available to users. Radix-HR, Owner, Us, We, Our, Ours and other first-person pronouns will refer to the Owner, as well as all employees and affiliates of the Owner.
            </p>
            <p>
              <strong>b) You, the User, the Client:</strong> You, as the user of the Website, will be referred to throughout these Terms of Service with second-person pronouns such as You, Your, Yours, or as User or Client. For the purpose of these Terms of Service, the term &quot;User&quot; or &quot;you&quot; shall mean any natural or legal person who person is accessing the Website. The term &quot;Your&quot; shall be construed accordingly.
            </p>
            <p>
              <strong>c) Parties:</strong> Collectively, the parties to these Terms of Service (the Owner and You) will be referred to as Parties.
            </p>

            <h2>2) Assent & Acceptance</h2>
            <p>
              By using the Website, You warrant that You have read and reviewed these Terms of Service and that You agree to be bound by it. If You do not agree to be bound by these Terms of Service, please leave the Website immediately. The Owner only agrees to provide use of this Website and Services to You if You assent to these Terms of Service. Further, based on the Services obtained by a User, additional terms and conditions in respect of the specific Services may apply, which shall be deemed an agreement between the Users and the Owner.
            </p>

            <h2>3) Age Restriction</h2>
            <p>
              You must be at least 18 (eighteen) years of age to use this Website or any Services contained herein. By using this Website, You represent and warrant that You are at least 18 years of age and may legally agree to these Terms of Service. The Owner assumes no responsibility or liability for any misrepresentation of Your age.
            </p>

            <h2>4) About the Site</h2>
            <p>
              The Website does not screen or censor the users who register on and access the Website. You assume all risks associated with dealing with other users with whom you come in contact through the Website. You agree to use the Website only for lawful purposes without infringing the rights or restricting the use of this Website by any third party.
            </p>

            <h2>5) License to Use Website</h2>
            <p>
              The Owner may provide You with certain information as a result of Your use of the Website or Services. Such information may include but is not limited to, documentation, data, or information developed by the Owner, and other materials which may assist in Your use of the Website or Services (&quot;Owner Materials&quot;). Subject to these Terms of Service, the Owner grants You a non-exclusive, limited, non-transferable and revocable license to use the Owner Materials solely in connection with Your use of the Website and Services. The Owner Materials may not be used for any other purpose and this license terminates upon Your cessation of use of the Website or Services or at the termination of these Terms of Service.
            </p>
            <p>
              You agree not to collect contact information of other Users from the Website or download or copy any information by means of unsolicited access so as to communicate directly with them or for any reason whatsoever.
            </p>
            <p>
              Any unauthorized use by you shall terminate the permission or license granted to you by the Website and You agree that you shall not bypass any measures used by the Owner to prevent or restrict access to the Website.
            </p>

            <h2>6) Intellectual Property</h2>
            <p>
              You agree that the Website and all Services provided by the Owner are the property of the Owner, including all copyrights, trademarks, trade secrets, patents and other intellectual property (&quot;Owner IP&quot;). You agree that the Owner owns all right, title and interest in and to the Owner IP and that You will not use the Owner IP for any unlawful or infringing purpose. You agree not to reproduce or distribute the Owner IP in any way, including electronically or via registration of any new trademarks, trade names, service marks or Uniform Resource Locators (URLs), without express written permission from the Owner.
            </p>

            <h2>7) User Obligations</h2>
            <p>
              As a user of the Website or Services, You may be asked to register with Us. When You do so, You will choose a user identifier, which may be Your email address or another term, as well as a password. You may also provide personal information, including, but not limited to, Your name. You are responsible for ensuring the accuracy of this information. This identifying information will enable You to use the Website and Services. You must not share such identifying information with any third party and if You discover that Your identifying information has been compromised, You agree to notify Us immediately in writing. An email notification will suffice. You are responsible for maintaining the safety and security of Your identifying information as well as keeping Us apprised of any changes to Your identifying information. Providing false or inaccurate information, or using the Website or Services to further fraud or unlawful activity is grounds for immediate termination of these Terms of Service. The Owner reserves the right to refuse service, terminate accounts, or remove or edit content in its sole discretion.
            </p>
            <p>
              We reserve the right to refuse service or refuse to sell the products on the Website at our sole discretion to anyone for any reason at any time.
            </p>

            <h2>8) Acceptable Use</h2>
            <p>
              You agree not to use the Website or Services for any unlawful purpose or any purpose prohibited under this clause. You agree not to use the Website or Services in any way that could damage the Website, Services or general business of the Owner.
            </p>
            <p><strong>You further agree not to use the Website or Services:</strong></p>
            <ul>
              <li>To harass, abuse, or threaten others or otherwise violate any person&apos;s legal rights;</li>
              <li>To violate any intellectual property rights of the Owner or any third party;</li>
              <li>To upload or otherwise disseminate any computer viruses or other software that may damage the property of another;</li>
              <li>To perpetrate any fraud;</li>
              <li>To engage in or create any unlawful gambling, sweepstakes, or pyramid scheme;</li>
              <li>To publish or distribute any obscene or defamatory material;</li>
              <li>To publish or distribute any material that incites violence, hate or discrimination towards any group;</li>
              <li>To unlawfully gather information about others.</li>
            </ul>

            <h2>9) Communication</h2>
            <p>
              You understand that each time uses the Website in any manner, you agree to these Terms. By agreeing to these Terms, you acknowledge that you are interested in availing and purchasing the Services that you have selected and consent to receive communications via phone or electronic records from the Website including e-mail messages telling you about products and services offered by the Website (or its affiliates and partners) and understanding your requirements. Communication can also be by posting any notices on the Website. You agree that the communications sent to You by the Website shall not be construed as spam or bulk under any law prevailing in any country where such communication is received.
            </p>

            <h2>10) Reverse Engineering & Security</h2>
            <p>You agree not to undertake any of the following actions:</p>
            <ul>
              <li>Reverse engineer, or attempt to reverse engineer or disassemble any code or software from or on the Website or Services;</li>
              <li>Violate the security of the Website or Services through any unauthorized access, circumvention of encryption or other security tools, data mining or interference to any host, user or network.</li>
            </ul>

            <h2>11) Data Loss</h2>
            <p>
              The Owner does not accept responsibility for the security of Your account or content. You agree that Your use of the Website or Services is at Your own risk.
            </p>

            <h2>12) Indemnification</h2>
            <p>
              You agree to defend and indemnify the Owner and any of its affiliates (if applicable) and hold Us harmless against any and all legal claims and demands, including reasonable attorney&apos;s fees, which may arise from or relate to Your use or misuse of the Website or Services, Your breach of these Terms of Service, or Your conduct or actions. You agree that the Owner shall be able to select its own legal counsel and may participate in its own defence if the Owner wishes.
            </p>

            <h2>13) Spam Policy</h2>
            <p>
              You are strictly prohibited from using the Website or any of the Owner&apos;s Services for illegal spam activities, including gathering email addresses and personal information from others or sending any mass commercial emails.
            </p>

            <h2>14) Third-Party Links & Content</h2>
            <p>
              The Owner may occasionally post links to third-party websites or other services. You agree that the Owner is not responsible or liable for any loss or damage caused as a result of Your use of any third party services linked to from Our Website.
            </p>

            <h2>15) Modification & Variation</h2>
            <p>
              The Owner may, from time to time and at any time without notice to You, modify these Terms of Service. You agree that the Owner has the right to modify these Terms of Service or revise anything contained herein. You further agree that all modifications to these Terms of Service are in full force and effect immediately upon posting on the Website and that modifications or variations will replace any prior version of these Terms of Service unless prior versions are specifically referred to or incorporated into the latest modification or variation of these Terms of Service.
            </p>

            <h2>16) Entire Agreement</h2>
            <p>
              This Agreement constitutes the entire understanding between the Parties with respect to any and all use of this Website. This Agreement supersedes and replaces all prior or contemporaneous agreements or understandings, written or oral, regarding the use of this Website.
            </p>

            <h2>17) Service Interruptions</h2>
            <p>
              The Owner may need to interrupt Your access to the Website to perform maintenance or emergency services on a scheduled or unscheduled basis. You agree that Your access to the Website may be affected by unanticipated or unscheduled downtime, for any reason, but that the Owner shall have no liability for any damage or loss caused as a result of such downtime.
            </p>

            <h2>18) Term, Termination & Suspension</h2>
            <p>
              The Owner may terminate these Terms of Service with You at any time for any reason, with or without cause. The Owner specifically reserves the right to terminate these Terms of Service if You violate any of the terms outlined herein, including, but not limited to, violating the intellectual property rights of the Owner or a third party, failing to comply with applicable laws or other legal obligations, and/or publishing or distributing illegal material. If You have registered for an account with Us, You may also terminate these Terms of Service at any time by contacting Us and requesting termination. At the termination of these Terms of Service, any provisions that would be expected to survive termination by their nature shall remain in full force and effect.
            </p>

            <h2>19) No Warranties</h2>
            <p>
              You agree that Your use of the Website and Services is at Your sole and exclusive risk and that any Services provided by Us are on an &quot;As Is&quot; basis. The Owner hereby expressly disclaims any and all express or implied warranties of any kind, including, but not limited to the implied warranty of fitness for a particular purpose and the implied warranty of merchantability. The Owner makes no warranties that the Website or Services will meet Your needs or that the Website or Services will be uninterrupted, error-free, or secure. The Owner also makes no warranties as to the reliability or accuracy of any information on the Website or obtained through the Services. You agree that any damage that may occur to You, through Your computer system, or as a result of the loss of Your data from Your use of the Website or Services is Your sole responsibility and that the Owner is not liable for any such damage or loss.
            </p>

            <h2>20) Limitation on Liability</h2>
            <p>
              The Owner is not liable for any damages that may occur to You as a result of Your use of the Website or Services, to the fullest extent permitted by law.
            </p>

            <h2>21) General Provisions</h2>
            <p>
              <strong>a) Language:</strong> All communications made or notices given pursuant to these Terms of Service shall be in the English language.
            </p>
            <p>
              <strong>b) Jurisdiction, Venue & Governing Law:</strong> Through Your use of the Website or Services, You agree that the laws of India shall govern any matter or dispute relating to or arising out of these Terms of Service, as well as any dispute of any kind that may arise between You and the Owner, with the exception of its conflict of law provisions. In case any litigation specifically permitted under these Terms of Service is initiated, the Parties agree to submit to the exclusive jurisdiction of the courts at United Arab Emirates, India. The Parties agree that this choice of law, venue, and jurisdiction provision is not permissive, but rather mandatory in nature.
            </p>
            <p>
              <strong>c) Severability:</strong> If any part or sub-part of these Terms of Service is held invalid or unenforceable by a court of law or competent arbitrator, the remaining parts and sub-parts will be enforced to the maximum extent possible.
            </p>
            <p>
              <strong>d) No Waiver:</strong> In the event that We fail to enforce any provision of these Terms of Service, this shall not constitute a waiver of any future enforcement of that provision or of any other provision.
            </p>
            <p>
              <strong>e) Headings for Convenience Only:</strong> Headings of parts and sub-parts under these Terms of Service are for convenience and organization, only. Headings shall not affect the meaning of any provisions of these Terms of Service.
            </p>
            <p>
              <strong>f) No Agency, Partnership or Joint Venture:</strong> No agency, partnership, or joint venture has been created between the Parties as a result of these Terms of Service. No Party has any authority to bind the other to third parties.
            </p>
            <p>
              <strong>g) Electronic Communications Permitted:</strong> Electronic communications are permitted to both Parties under these Terms of Service, including e-mail or fax. For any questions or concerns, please email Us at the following address: <a href="mailto:info@radixhr.com" className="text-[#703a95] hover:underline">info@radixhr.com</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
