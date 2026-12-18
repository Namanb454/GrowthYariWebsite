import type { Metadata } from "next";
import { Shell } from "@/components/marketing/Page";
import { Container, Label } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Privacy Policy — GrowthYari",
  description: "How GrowthYari collects, uses, shares, stores and protects personal information on its website and assessment platform.",
};

/** A paragraph, a bullet list, a sub-heading (h), or a bold label (l). */
type Block = string | string[] | { h: string } | { l: string };
type Section = { id: string; title: string; blocks: Block[] };

/** Set to false once every highlighted placeholder has been confirmed. */
const DRAFT = true;

const sections: Section[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    blocks: [
      `At GrowthYari, we believe that trust is fundamental to evidence-based hiring. Protecting the personal information of employers, candidates and individuals who interact with our platform is an important part of that responsibility.`,
      `This Privacy Policy explains how GrowthYari collects, uses, processes, stores, shares and protects personal information when you access our website, use our services or participate in an employer-invited assessment.`,
      `GrowthYari is operated by [Registered Legal Entity Name], referred to in this Privacy Policy as "GrowthYari", "we", "us" or "our".`,
      `Our platform helps employers define hiring requirements, create role-specific assessments, evaluate demonstrated competencies and make evidence-backed hiring decisions.`,
    ],
  },
  {
    id: "scope",
    title: "2. Scope of This Privacy Policy",
    blocks: [
      `This Privacy Policy applies to:`,
      [
        "Visitors accessing our website.",
        "Employers and organisations registered on GrowthYari.",
        "Recruiters, hiring managers and authorised employer representatives.",
        "Candidates invited by employers to complete assessments.",
        "Individuals contacting us for product enquiries, demonstrations or support.",
        "Individuals interacting with our platform and related services.",
      ],
      `GrowthYari currently operates an employer-led assessment platform. Candidates participate in assessments through invitations provided by employers and cannot independently register to take assessments.`,
    ],
  },
  {
    id: "information-we-collect",
    title: "3. Information We Collect",
    blocks: [
      { h: "3.1 Employer and Organisation Information" },
      `When an employer registers or uses GrowthYari, we may collect:`,
      [
        "Full name.",
        "Business email address.",
        "Phone number.",
        "Organisation name.",
        "Professional designation.",
        "Company information.",
        "Account authentication information.",
        "Hiring requirements.",
        "Job descriptions.",
        "Hiring Theses.",
        "Competency requirements.",
        "Assessment configurations.",
        "Uploaded business documents and reference materials.",
        "Recruiter notes and evaluation feedback.",
        "Credit purchases, usage and transaction information.",
        "Communication and support history.",
      ],
      `Where voice-enabled features are used, we may also process voice recordings, transcripts and information voluntarily provided during those interactions.`,
      { h: "3.2 Candidate Information" },
      `When an employer invites a candidate to participate in an assessment, we may receive or collect:`,
      [
        "Full name.",
        "Email address.",
        "Phone number.",
        "Job application information.",
        "Employer-provided candidate information.",
        "Educational and professional information, where provided.",
        "Resume and supporting documents, where voluntarily submitted.",
        "Assessment responses.",
        "Audio and video recordings.",
        "Written responses.",
        "Recorded presentations or pitches.",
        "Practical task submissions.",
        "Assessment transcripts.",
        "Assessment completion information.",
        "Competency evaluations.",
        "Supporting evidence and evaluation reasoning.",
      ],
      `The information collected depends on the assessment designed by the inviting employer.`,
      { h: "3.3 Assessment-Generated Information" },
      `GrowthYari processes assessment activities to generate structured evaluation information, which may include:`,
      [
        "Demonstrated competency levels.",
        "Task-level evaluation results.",
        "Supporting quotes from assessment responses.",
        "Assessment recordings and transcripts.",
        "Competency alignment with role requirements.",
        "Evaluation reasoning.",
        "Assessment duration and completion status.",
        "Human review and evaluation records.",
        "Recruiter feedback and shortlisting status.",
      ],
      `This information is intended to assist employers in evaluating candidates against their defined hiring requirements.`,
      { h: "3.4 Website and Technical Information" },
      `When you access our website or platform, we may collect certain technical information, depending on the features and technologies in use, including:`,
      [
        "IP address.",
        "Browser type and version.",
        "Device and operating system information.",
        "Login and access activity.",
        "Session information.",
        "Website usage information.",
        "Error logs and diagnostic information.",
        "Cookies and similar technologies.",
      ],
      { h: "3.5 Payment and Transaction Information" },
      `GrowthYari operates on an employer-funded, credit-based assessment model.`,
      `When employers purchase credits, we may process billing information, transaction references, payment status, credit balances and assessment usage records.`,
      `Where third-party payment service providers are used, payment information is processed in accordance with the applicable payment provider's privacy and security practices.`,
      `Candidates are not charged by GrowthYari for completing employer-invited assessments.`,
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Your Information",
    blocks: [
      `We process personal information for purposes connected with providing, maintaining and protecting our services. These purposes include:`,
      { l: "Providing Platform Services" },
      [
        "Creating and managing employer accounts.",
        "Authenticating authorised users.",
        "Managing employer organisations and access permissions.",
        "Supporting the creation of Hiring Theses and job descriptions.",
        "Generating and configuring assessments.",
        "Delivering assessment invitations.",
        "Enabling candidates to complete assessments.",
        "Generating and presenting candidate evaluations.",
      ],
      { l: "Supporting Evidence-Based Hiring" },
      [
        "Evaluating candidate responses against defined competencies.",
        "Generating transcripts and structured assessment evidence.",
        "Identifying demonstrated abilities relevant to hiring requirements.",
        "Providing supporting information to authorised employers.",
        "Supporting human review of assessment evaluations.",
        "Maintaining evaluation records and audit trails.",
      ],
      { l: "Managing Payments and Credits" },
      [
        "Processing employer credit purchases.",
        "Maintaining transaction and billing records.",
        "Tracking assessment-related credit consumption.",
        "Managing account credit balances.",
        "Resolving billing and payment-related enquiries.",
      ],
      { l: "Maintaining Platform Operations" },
      [
        "Monitoring platform performance.",
        "Identifying and resolving technical issues.",
        "Maintaining service reliability.",
        "Preventing unauthorised access and misuse.",
        "Protecting the security of accounts and information.",
      ],
      { l: "Communication and Support" },
      [
        "Responding to enquiries.",
        "Providing technical assistance.",
        "Facilitating product demonstrations.",
        "Sending assessment-related communications.",
        "Communicating important service or policy updates.",
        "Sending marketing communications where permitted by applicable law.",
      ],
      { l: "Legal and Regulatory Compliance" },
      [
        "Complying with applicable laws and regulations.",
        "Responding to lawful requests from competent authorities.",
        "Resolving disputes.",
        "Protecting the legal rights and interests of GrowthYari and its users.",
      ],
    ],
  },
  {
    id: "ai-and-automated-evaluations",
    title: "5. Artificial Intelligence and Automated Evaluations",
    blocks: [
      `GrowthYari uses artificial intelligence to support various aspects of its assessment and evaluation services. AI-enabled processing may include:`,
      [
        "Drafting hiring requirements.",
        "Generating assessment activities.",
        "Conducting conversational assessments.",
        "Transcribing audio responses.",
        "Analysing written and spoken responses.",
        "Evaluating demonstrated competencies.",
        "Identifying relevant supporting evidence.",
        "Generating structured evaluation reasoning.",
      ],
      `Where necessary to deliver these services, relevant information may be processed by authorised third-party AI service providers.`,
      `AI-generated evaluations are intended to provide decision-support information. They may contain limitations, inaccuracies or errors and should be reviewed in the context of the applicable role and assessment.`,
      { l: "Human-Led Hiring Decisions" },
      `GrowthYari does not independently make final hiring decisions.`,
      `Employers remain responsible for reviewing candidate evidence, exercising appropriate human judgement, shortlisting applicants and making employment decisions.`,
      `An assessment result does not constitute a guarantee of employment, professional suitability or future job performance.`,
    ],
  },
  {
    id: "recordings",
    title: "6. Audio, Video and Assessment Recordings",
    blocks: [
      `Certain GrowthYari assessments may involve recording audio, video or both. Recordings may be collected when an assessment includes:`,
      [
        "Voice-based role-plays.",
        "Conversational assessments.",
        "Recorded self-introductions.",
        "Recorded sales pitches.",
        "Video responses.",
        "Other recording-enabled assessment activities.",
      ],
      `These recordings may be processed to:`,
      [
        "Generate assessment transcripts.",
        "Evaluate communication and role-specific competencies.",
        "Provide supporting evidence for evaluations.",
        "Enable authorised employer review.",
        "Support evaluation quality and accountability.",
        "Investigate assessment-related technical issues.",
      ],
      `Where recording is required, relevant information about recording and its purpose will be presented before the recording-enabled activity begins.`,
      `Microphone and camera access is subject to the relevant device and browser permissions.`,
      `If a candidate chooses not to provide permissions required for an assessment activity, they may be unable to complete that activity.`,
      `GrowthYari will obtain consent where required by applicable law before collecting or processing recordings.`,
    ],
  },
  {
    id: "sharing-with-employers",
    title: "7. Sharing Information With Employers",
    blocks: [
      `GrowthYari facilitates candidate assessments on behalf of participating employers.`,
      `When a candidate completes an employer-invited assessment, relevant assessment information may be made available to the inviting employer and its authorised representatives. This may include:`,
      [
        "Candidate application information.",
        "Assessment responses.",
        "Audio and video recordings.",
        "Transcripts.",
        "Task submissions.",
        "Competency evaluations.",
        "Supporting evidence.",
        "Evaluation reasoning.",
        "Assessment completion information.",
      ],
      `Employers use this information to evaluate applicants as part of their recruitment process.`,
      `Candidate assessment information is not intended to be publicly accessible or made available to unrelated employers.`,
      `Employers may separately retain and process information received through GrowthYari in accordance with their own recruitment requirements, privacy policies and applicable legal obligations.`,
      `GrowthYari and participating employers may have different responsibilities for processing personal information depending on the purpose of processing and applicable law.`,
      `Candidates may contact the inviting employer directly regarding its recruitment decisions and independent use of candidate information.`,
    ],
  },
  {
    id: "sharing-with-third-parties",
    title: "8. Sharing Information With Third Parties",
    blocks: [
      `GrowthYari may share personal information with third parties where necessary to provide its services, meet legal obligations or protect the platform. Such third parties may include:`,
      { l: "Technology and Infrastructure Providers" },
      `Providers supporting cloud hosting, databases, storage, application infrastructure and platform operations.`,
      { l: "Artificial Intelligence Providers" },
      `Providers supporting conversational AI, transcription, assessment generation, response analysis and competency evaluations.`,
      { l: "Communication Providers" },
      `Providers supporting email delivery, assessment invitations, authentication and other service-related communications.`,
      { l: "Payment Service Providers" },
      `Providers facilitating employer payments, credit purchases and transaction processing.`,
      { l: "Analytics and Monitoring Providers" },
      `Providers supporting website analytics, technical monitoring, error detection and service reliability, where implemented.`,
      { l: "Professional Advisers and Legal Authorities" },
      `Legal advisers, auditors, regulatory authorities and other authorised parties where disclosure is required or permitted by law.`,
      { l: "Business Transfers" },
      `In the event of a merger, acquisition, restructuring or transfer of business assets, relevant information may be transferred subject to applicable legal requirements and appropriate privacy safeguards.`,
      `Information shared with service providers must be limited to what is necessary for the relevant service, subject to applicable contractual and legal safeguards.`,
    ],
  },
  {
    id: "ai-model-training",
    title: "9. Use of Information for AI Model Training",
    blocks: [
      `Assessment information is processed primarily to provide assessment, evaluation and related platform services.`,
      `[Insert GrowthYari's verified policy regarding the use of employer information, candidate responses, recordings, transcripts and evaluation information for internal AI model training, product improvement and third-party AI provider training.]`,
      `Where personal information is proposed to be used for a purpose beyond the disclosed assessment services, GrowthYari will provide the relevant notice and obtain consent or establish another lawful basis where required by applicable law.`,
    ],
  },
  {
    id: "legal-basis-and-consent",
    title: "10. Legal Basis and Consent",
    blocks: [
      `GrowthYari processes personal information in accordance with applicable legal requirements. Depending on the nature and purpose of the processing, this may include:`,
      [
        "Consent provided for specified processing activities.",
        "Other legitimate uses expressly permitted by applicable law.",
        "Processing required or permitted to comply with legal obligations.",
      ],
      `Where consent is required, GrowthYari will seek consent for the relevant purposes and provide information about the personal data being collected and its intended use.`,
      `Individuals may withdraw consent through the applicable platform mechanism or by contacting GrowthYari using the details provided in this Privacy Policy.`,
      `Withdrawal of consent does not affect the lawfulness of processing carried out before such withdrawal.`,
      `Certain platform services or assessment activities may become unavailable where the information necessary to provide them can no longer be processed.`,
    ],
  },
  {
    id: "retention",
    title: "11. Data Retention",
    blocks: [
      `GrowthYari retains personal information for the period reasonably necessary to fulfil the purposes for which it was collected, subject to applicable legal requirements and contractual obligations. Retention periods may differ depending on the type of information involved.`,
      { l: "Employer Account Information" },
      `[Insert employer account and organisation data retention period.]`,
      { l: "Candidate Assessment Information" },
      `[Insert retention period for assessment submissions, recordings, transcripts and competency evaluations.]`,
      { l: "Billing and Transaction Records" },
      `Retained for the period necessary to meet applicable accounting, taxation, contractual and legal requirements.`,
      { l: "Security and Audit Logs" },
      `[Insert applicable security and audit log retention period.]`,
      { l: "Backups" },
      `[Insert backup retention and deletion schedule.]`,
      `Where information is no longer required, GrowthYari will delete or anonymise it, subject to applicable legal requirements and legitimate retention obligations permitted by law.`,
      `Employers may separately retain information that they have lawfully obtained through their recruitment activities.`,
    ],
  },
  {
    id: "security",
    title: "12. Data Security",
    blocks: [
      `GrowthYari recognises the importance of protecting personal information and confidential hiring data. We aim to maintain reasonable technical and organisational safeguards appropriate to the nature of the information being processed. These safeguards may include, where implemented:`,
      [
        "Secure authentication.",
        "Role-based access permissions.",
        "Restricted access to candidate assessment information.",
        "Controlled access to assessment recordings.",
        "Encryption of information during transmission and storage.",
        "Platform monitoring and audit logging.",
        "Secure infrastructure and storage practices.",
        "Security incident management procedures.",
      ],
      `No method of electronic transmission or storage can guarantee absolute security.`,
      `Users are responsible for maintaining the confidentiality of their account credentials and notifying GrowthYari of suspected unauthorised account activity.`,
      `Where a personal data breach occurs, GrowthYari will take appropriate action and provide notifications as required under applicable law.`,
    ],
  },
  {
    id: "cookies",
    title: "13. Cookies and Similar Technologies",
    blocks: [
      `GrowthYari may use cookies and similar technologies to support website and platform functionality. These technologies may include:`,
      { l: "Essential Cookies" },
      `Used to support authentication, session management, security and essential platform operations.`,
      { l: "Functional Cookies" },
      `Used to remember preferences and support relevant website or platform functionality.`,
      { l: "Analytics Cookies" },
      `Used, where implemented, to understand website usage and improve the user experience.`,
      { l: "Marketing Cookies" },
      `Used, where implemented and permitted, to measure marketing activities or deliver relevant communications.`,
      `Users may manage certain cookie preferences through their browser settings or available website controls. Disabling essential cookies may affect the functionality of the platform.`,
      `Where required by applicable law, consent will be obtained before using non-essential cookies.`,
    ],
  },
  {
    id: "your-rights",
    title: "14. Your Privacy Rights",
    blocks: [
      `Subject to applicable law and the nature of the processing, individuals may have the right to:`,
      { l: "Access Information" },
      `Request information about personal data being processed and relevant processing activities.`,
      { l: "Correct Information" },
      `Request correction, completion or updating of inaccurate or incomplete personal information.`,
      { l: "Request Erasure" },
      `Request deletion of personal information where retention is no longer required or otherwise permitted by law.`,
      { l: "Withdraw Consent" },
      `Withdraw consent for processing activities that rely on consent.`,
      { l: "Raise a Grievance" },
      `Submit complaints or concerns regarding the processing of personal information.`,
      { l: "Nominate Another Individual" },
      `Where provided by applicable law, nominate another individual to exercise relevant privacy rights in the event of death or incapacity.`,
      `Individuals may also approach the relevant statutory authority, including the Data Protection Board of India when applicable, in accordance with the relevant legal procedures.`,
      `To exercise your rights, please contact GrowthYari using the contact information provided below. We may request reasonable information to verify your identity before responding to a request.`,
      `Where a request concerns information processed on behalf of an employer, we may coordinate with the relevant employer or direct you to the appropriate contact, while fulfilling our own applicable obligations.`,
    ],
  },
  {
    id: "employer-responsibilities",
    title: "15. Employer Responsibilities",
    blocks: [
      `Employers using GrowthYari are responsible for:`,
      [
        "Providing candidate information lawfully.",
        "Having an appropriate legal basis for inviting candidates and sharing their information.",
        "Providing appropriate recruitment-related privacy information.",
        "Creating lawful and relevant assessment requirements.",
        "Restricting access to candidate information to authorised personnel.",
        "Using assessment information for legitimate recruitment purposes.",
        "Maintaining the confidentiality of assessment information.",
        "Complying with applicable employment, privacy and data protection laws.",
        "Exercising appropriate human judgement when making hiring decisions.",
        "Handling information exported or otherwise retained outside GrowthYari responsibly.",
      ],
      `Employers must not use GrowthYari to collect unnecessary personal information or conduct unlawful or discriminatory assessment activities.`,
    ],
  },
  {
    id: "childrens-privacy",
    title: "16. Children's Privacy",
    blocks: [
      `GrowthYari is intended for professional recruitment and employment-related assessments.`,
      `[Confirm whether GrowthYari restricts assessment participation to individuals aged 18 years or older.]`,
      `Where information relating to individuals under the age of 18 is processed, GrowthYari will comply with applicable requirements concerning children's personal data, including parental or guardian consent where required.`,
      `If you believe that a child's personal information has been collected or processed without the required authorisation, please contact us.`,
    ],
  },
  {
    id: "international-processing",
    title: "17. International Data Processing",
    blocks: [
      `GrowthYari primarily serves employers in India. Depending on the infrastructure and service providers used, personal information may be stored or processed in India or other jurisdictions.`,
      `Where personal information is transferred outside India, GrowthYari will comply with applicable legal requirements and restrictions concerning such transfers and implement appropriate safeguards.`,
      `[Insert confirmed hosting regions and relevant international processing arrangements.]`,
    ],
  },
  {
    id: "third-party-services",
    title: "18. Third-Party Websites and Services",
    blocks: [
      `Our website or platform may contain links to third-party websites and services. GrowthYari is not responsible for the independent privacy practices or content of external websites.`,
      `Users are encouraged to review the privacy policies of third-party services before providing personal information to them.`,
      `This does not limit GrowthYari's responsibilities for third-party service providers processing information on its behalf.`,
    ],
  },
  {
    id: "marketing",
    title: "19. Marketing Communications",
    blocks: [
      `GrowthYari may send product updates, announcements, educational information and promotional communications where permitted under applicable law. Recipients may opt out of promotional communications using the available unsubscribe mechanism or by contacting us.`,
      `Opting out of marketing communications does not necessarily prevent the receipt of essential service-related communications, including assessment invitations, account notifications, security updates and transaction-related messages.`,
    ],
  },
  {
    id: "changes",
    title: "20. Changes to This Privacy Policy",
    blocks: [
      `GrowthYari may update this Privacy Policy to reflect changes in its services, technology, business operations or applicable legal requirements. Updated versions will be made available on our website with a revised last updated date.`,
      `Where required by applicable law, we will provide additional notice or obtain renewed consent for material changes to the purposes or manner in which personal information is processed.`,
    ],
  },
  {
    id: "contact",
    title: "21. Grievance Redressal and Contact Information",
    blocks: [
      `If you have questions, concerns, complaints or requests regarding your personal information or this Privacy Policy, please contact us.`,
      [
        "GrowthYari",
        "Registered Legal Entity: [Registered Company Name]",
        "Registered Office: [Registered Office Address]",
        "Grievance Officer: [Full Name]",
        "Designation: [Designation]",
        "Privacy Email: [Official Privacy Email Address]",
        "Contact Number: [Official Contact Number]",
        "Website: https://growthyari.com/",
      ],
      `We will review privacy-related requests and grievances and respond within the timeframes prescribed by applicable law, including within one month where the applicable Information Technology privacy rules require it.`,
    ],
  },
];

/** Splits text so every [bracketed placeholder] is highlighted until it is confirmed. */
function Text({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <mark key={i} className="rounded bg-amber-100 px-1 text-ink">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === "string") {
          return (
            <p key={i} className="mt-4 text-[16px] leading-relaxed text-ink/80">
              <Text s={b} />
            </p>
          );
        }
        if (Array.isArray(b)) {
          return (
            <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-ink/80 marker:text-ink/40">
              {b.map((item) => (
                <li key={item}>
                  <Text s={item} />
                </li>
              ))}
            </ul>
          );
        }
        if ("h" in b) {
          return (
            <h3 key={i} className="mt-8 text-lg tracking-tight">
              {b.h}
            </h3>
          );
        }
        return (
          <p key={i} className="mt-6 font-medium text-ink">
            {b.l}
          </p>
        );
      })}
    </>
  );
}

export default function PrivacyPage() {
  return (
    <Shell>
      <section className="relative overflow-hidden bg-night pt-40 pb-20 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <Container className="relative">
          <div className="mx-auto max-w-3xl">
            <Label dark>Legal</Label>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">Privacy Policy</h1>
            <p className="mt-6 text-[15px] text-white/65">
              Effective Date: <Text s="[Effective Date]" /> · Last Updated: <Text s="[Last Updated Date]" />
            </p>
          </div>
        </Container>
      </section>

      <section className="relative pt-12 pb-4">
        <Container>
          <div className="mx-auto max-w-3xl">
            {DRAFT && (
              <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-[14px] leading-relaxed text-ink">
                Draft. Replace the highlighted placeholders with confirmed details before this page is published.
              </p>
            )}
            <nav aria-label="On this page" className="mt-10 rounded-2xl border border-line p-6">
              <p className="text-[13px] font-medium text-ink">On this page</p>
              <ol className="mt-4 grid gap-2 text-[14px] text-muted sm:grid-cols-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-ink">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </Container>
      </section>

      <section className="relative pb-24">
        <Container>
          <article className="mx-auto max-w-3xl">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-line pt-10 pb-4">
                <h2 className="text-2xl tracking-tight">{s.title}</h2>
                <Body blocks={s.blocks} />
              </section>
            ))}

            <div className="mt-16 border-t border-line pt-10">
              <p className="serif text-3xl text-ink">GrowthYari — Hired on evidence.</p>
              <p className="mt-3 text-[15px] text-muted">Committed to responsible technology, meaningful evidence and informed human decisions.</p>
            </div>
          </article>
        </Container>
      </section>
    </Shell>
  );
}
