import { SiteHeader, SiteFooter, BackLink } from "../shared";
const assetPathPrefix = "/assets";
const imgKeyboardArrowLeft = `${assetPathPrefix}/ca07975e5be988de.svg`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/256c3e6889a8aec5.svg`;
const imgLine1 = `${assetPathPrefix}/8feae8755c4ca1a7.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgImageWrlZQusUKpcFx5Ll9MKi1PP14Png = `${assetPathPrefix}/2f0f34cb37e29092.png`;
const imgImageHJfi392Fp0FrX7FWRfmGEy1Det4Png = `${assetPathPrefix}/5af1e3128682ffe8.png`;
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

export default function Cd() {
  return (
    <div className="page-root" data-node-id="1884:2496" data-name="CD">
      <div className="page-stack" data-node-id="1884:2497">
        <SiteHeader />
        <main id="main-content" className="main-content">
        <div className="bg-[#fafafa] border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[36px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2499">
          <BackLink />
          <div className="h-[50.41px] overflow-clip relative shrink-0 w-[1206px]" data-node-id="1884:2501" data-name="Container">
            <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] left-0 not-italic text-[#2b2b2b] text-[36px] top-[calc(50%-0.2px)] whitespace-nowrap" data-node-id="1884:2502">
              <h1 className="leading-[normal]">Chamber of Deputies (Government) 2025 - to present</h1>
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[1234.7px] whitespace-pre-wrap" data-node-id="1884:2503">
            <p className="leading-[normal] mb-0">Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility within the Chamber of Deputies in Brazil. My role is to contribute to the design and improvement of internal digital systems that support legislative and administrative activities.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">Here we are focused on delivering accessible, user-centered solutions for public servants, members of Congress, and Brazilian citizens.</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[min-content]" data-node-id="1884:2504">
            <p className="leading-[normal]">Projects</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[min-content]" data-node-id="1884:2505">
            <p className="leading-[normal]">Data Workshop</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content] whitespace-pre-wrap" data-node-id="1884:2506">
            <p className="leading-[normal] mb-0">{`I led and facilitated a data analysis workshop, bringing together three different directorates from the Chamber of Deputies early in the process. During the sessions, I conducted activities that helped identify `}</p>
            <p className="leading-[normal]">{`the key data needed to improve work processes, as well as clarify which metrics each department should prioritize. `}</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[250.615px]" data-node-id="1884:2507">
            <p className="leading-[normal]">AI Ulysses Chat</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content] whitespace-pre-wrap" data-node-id="1884:2508">
            <p className="leading-[normal] mb-0">I was responsible for planning and conducting usability tests to evaluate this new product with real users. More than 20 participants took part in the study, including individuals with special needs.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">The research provided valuable insights into how the new version supports users in their day-to-day activities, which features could be further developed, and which areas required improvement.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">{`Following these findings, Ulysses Chat was officially launched on March 23, 2026. It is now used by over 4,000 professionals across different departments within the Chamber of Deputies, providing an `}</p>
            <p className="leading-[normal]">internal AI solution to enhance their workflows.</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] whitespace-nowrap" data-node-id="1884:2509">
            <p className="leading-[normal]">Ongoing Projects</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content] whitespace-pre-wrap" data-node-id="1884:2510">
            <p className="leading-[normal] mb-0">{`Due to the confidentiality and internal nature of the systems developed for the Chamber of Deputies, the projects I’ve been working on cannot be publicly shared at this time. At the moment, these projects `}</p>
            <p className="leading-[normal] mb-0">{`are still in progress. `}</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">However, once they are completed and properly reviewed, I intend to share key insights and outcomes whenever possible.</p>
          </div>
          <div className="content-stretch flex flex-col gap-[36px] items-start relative shrink-0 w-full" data-node-id="1884:2511">
            <div className="aspect-[546/264.0299987792969] relative shrink-0 w-full" data-node-id="1884:2512" data-name="Image → WrlZQusUKpcFx5LL9MKi1pP14.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImageWrlZQusUKpcFx5Ll9MKi1PP14Png} />
              </div>
            </div>
            <div className="aspect-[688/263.0799865722656] relative shrink-0 w-full" data-node-id="1884:2513" data-name="Image → hJFI392Fp0FrX7fWRfmGEy1det4.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImageHJfi392Fp0FrX7FWRfmGEy1Det4Png} />
              </div>
            </div>
          </div>
        </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}