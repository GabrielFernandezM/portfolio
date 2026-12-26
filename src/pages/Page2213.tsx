import { SiteHeader, SiteFooter, BackLink } from "../shared";
const assetPathPrefix = "/assets";
const imgKeyboardArrowLeft = `${assetPathPrefix}/ca07975e5be988de.svg`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/256c3e6889a8aec5.svg`;
const imgLine1 = `${assetPathPrefix}/8feae8755c4ca1a7.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgUntitled2S5SKMlmlcL96If24XyP89I6GuMPng = `${assetPathPrefix}/9137d2ca1bbc4e7f.png`;
const imgSvg1929624160690 = `${assetPathPrefix}/f21c22f7c7a9a6ac.svg`;

type BackComponentProps = {
  className?: string;
  property1?: "BackL";
};

function BackComponent({ className, property1 = "BackL" }: BackComponentProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="1859:15867">
      <div className="relative shrink-0 size-[40px]" data-node-id="1859:15828" data-name="Keyboard arrow left">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeyboardArrowLeft} />
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#00545c] text-[22px] whitespace-nowrap" data-node-id="1859:15827">
        <p className="leading-[normal]">{`Back to all projects `}</p>
      </div>
    </div>
  );
}

type MailProps = {
  className?: string;
  property1?: "Mail.Default";
};

function Mail({ className, property1 = "Mail.Default" }: MailProps) {
  return (
    <div className={className || "bg-[#fafafa] border border-[#151515] border-solid content-stretch drop-shadow-[0px_4px_0px_#151515] flex h-[50px] items-center p-[8px] relative rounded-[8px]"} data-node-id="1671:514">
      <div className="relative shrink-0 size-[24px]" data-node-id="1671:21" data-name="Mail → BEc91W5V0LJv2xslUqjsDOLFMg.png">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMailBEc91W5V0LJv2XslUqjsDolfMgPng} />
        </div>
      </div>
    </div>
  );
}

type LogosProps = {
  className?: string;
  property1?: "LogoLight";
};

function Logos({ className, property1 = "LogoLight" }: LogosProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="1897:1823">
      <div className="h-[62px] relative shrink-0 w-[40px]" data-node-id="1897:1809" data-name="MinhaLogo">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMinhaLogo} />
      </div>
      <div className="flex h-[40px] items-center justify-center relative shrink-0 w-0" data-node-id="1897:1816">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[40px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[0px] tracking-[4%] whitespace-nowrap" data-node-id="1897:1814">
        <p className="text-[28px]">
          <span className="[word-break:break-word] font-['Urbanist:Bold'] font-bold leading-[normal]">Gabriel</span>
          <span className="leading-[normal]">{` Fernández`}</span>
        </p>
      </div>
    </div>
  );
}

export default function Elux() {
  return (
    <div className="page-root" data-node-id="1884:2213" data-name="Elux">
      <div className="page-stack" data-node-id="1884:2214">
        <SiteHeader />
        <main id="main-content" className="main-content case-main">
        <div className="case-content bg-[#fafafa] border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[36px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2216">
          <BackLink />
          <div className="case-title relative shrink-0 w-full" data-node-id="1884:2218" data-name="Container">
            <div className="case-title-text font-['Inter:Regular'] font-normal text-[#2b2b2b] text-[36px]" data-node-id="1884:2219">
              <h1 className="leading-[normal]">Electrolux (Home Applience) 2023</h1>
            </div>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[1234.7px] whitespace-pre-wrap" data-node-id="1884:2220">
            <p className="leading-[normal] mb-0">{`Electrolux in Brazil is a leading home appliance manufacturer, offering a wide range of products such as refrigerators, washing machines, and ovens. Known for `}</p>
            <p className="leading-[normal]">innovation and quality, the company serves both residential and commercial markets, focusing on energy efficiency and modern design.</p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[min-content]" data-node-id="1884:2221">
            <p className="leading-[normal]">What is Electrolux Cuida?</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content] whitespace-pre-wrap" data-node-id="1884:2222">
            <p className="leading-[normal] mb-0">A post-sales website for registering products in exchange for benefits, making it easier and faster to request technical assistance and other Electrolux services.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">It offers tips, content, and exclusive services in exchange for registration, fostering customer loyalty and reinforcing brand presence.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">Given this, the company commissioned a survey where we needed to analyze data and figures to identify the areas requiring attention and the pain points of our users.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">{`Following, you will find the survey data, objectives, possible solutions, and the UX Writing process to address the problem. The UX Design process was handled by another professional in the field, working with `}</p>
            <p className="leading-[normal]">me, and therefore is not included here.</p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[250.615px]" data-node-id="1884:2223">
            <p className="leading-[normal]">Working Method</p>
          </div>
          <div className="aspect-[1760/649.4099731445312] relative shrink-0 w-full" data-node-id="1884:2224" data-name="Untitled_2_ → S5sKMlmlcL96If24xyP89I6GuM.png">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUntitled2S5SKMlmlcL96If24XyP89I6GuMPng} />
            </div>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content] whitespace-pre-wrap" data-node-id="1884:2225">
            <p className="leading-[normal] mb-0">The second most common reason for visiting the site is people wanting to contact the brand, hence the special focus on this topic.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">Before the process and changes, during the analyses, this was the contact section on the homepage. There was no dedicated contact page, and this section was closer to the footer.</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2226">
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">Out of 3,356 responses, 686 were filtered and deemed relevant to the topic;</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <ul className="list-disc mb-0">
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">Almost 50% of complaints were related to contacting the company;</span>
              </li>
              <li className="ms-[33px]">
                <span className="leading-[normal]">{`More than 20% couldn't find the topic they wanted to address on the contact page.`}</span>
              </li>
            </ul>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">Regarding the customer experience:</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <ul className="list-disc mb-0">
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">On average, 15% of customers who accessed the homepage reached the Customer Service section;</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">{`Both on Desktop and Mobile, we had more customers clicking on Chat and phone compared to "Contact Us";`}</span>
              </li>
              <li className="ms-[33px]">
                <span className="leading-[normal]">{`The "Contact Us" section had the highest number of responses marked as “Very Difficult” and “Difficult”.`}</span>
              </li>
            </ul>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">{`Hypothesis: This term ("Contact Us") might cause confusion due to its broadness, potentially creating user expectations of finding more resources than the functionality in question;`}</p>
            <p className="leading-[normal] whitespace-pre-wrap">Other figures show: the contact section on the Electrolux Cuida site has been one of the most accessed in recent months, with a high average time on the page and high bounce rate</p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[333.568px]" data-node-id="1884:2227">
            <p className="leading-[normal]">Defined Objectives</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2228">
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">Provide contact information in a centralized, detailed, and clear manner;</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <ul className="list-disc">
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">Improve SEO with redirection to a contact page;</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">Enhance usability by offering quick solutions when users think about contacting the company;</span>
              </li>
              <li className="ms-[33px]">
                <span className="leading-[normal]">Facilitate the user flow to find what they need.</span>
              </li>
            </ul>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] whitespace-nowrap" data-node-id="1884:2229">
            <p className="leading-[normal]">The UX Writing Process</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2230">
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">Analysis of the term “Contact Us” and its secondary functionalities;</p>
            <p className="leading-[normal] mb-0 whitespace-pre-wrap">​</p>
            <ul className="list-disc">
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">Benchmarking how competitors and companies in different fields name this section;</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">18 companies were analyzed, and based on the study results, not only the section for submitting the contact form but the entire page could have a new name.</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">{`Of the 18 companies, 12 used the brand name associated with terms like "service". This impacted SEO and search accuracy for the page;`}</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">The section name was reviewed due to the conducted research and Google Trends data showing searches were for “Electrolux contact” or “Electrolux service”;</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">The name change was suggested from Customer Service Channels to Electrolux Service;</span>
              </li>
              <li className="mb-0 ms-[33px]">
                <span className="leading-[normal]">All sections were rewritten with subtitles better explaining to users what action to take in each option;</span>
              </li>
              <li className="ms-[33px]">
                <span className="leading-[normal]">The term “Contact Us” became Email.</span>
              </li>
            </ul>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[849.756px]" data-node-id="1884:2231">
            <p className="leading-[normal]">Results</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[min-content]" data-node-id="1884:2232">
            <ul className="list-disc">
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[normal] text-[22px]">Reduced bounce rate by 20.7% and decreased average time on the page by 10 seconds in the first month;</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[normal] text-[22px]">More than 25% visits to the contact page, indicating it is easier to find the page in search engines.</span>
              </li>
              <li className="mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)]">
                <span className="leading-[normal] text-[22px]">In the second month, the average time on the page decreased by 10 seconds, with a reduced bounce rate and over 8% more views.</span>
              </li>
              <li className="leading-[normal] ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[22px]">
                {`In the third month - `}
                <span className="[word-break:break-word] font-['Poppins:Bold'] not-italic">Black Friday</span>
                {` - there was an increase of nearly 32% visits, a reduced bounce rate, and the average time on the page dropped by over a minute.`}
              </li>
            </ul>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] h-[33px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[1246px]" data-node-id="1884:2233">
            <p className="text-[22px]">
              <span className="font-['Poppins:Bold'] leading-[normal]">Access the new page, which is now live</span>
              <span className="font-['Poppins:Regular'] leading-[normal]">{`: https://cuida.electrolux.com.br/contato`}</span>
            </p>
          </div>
        </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}