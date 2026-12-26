import { SiteHeader, SiteFooter, BackLink } from "../shared";
const assetPathPrefix = "/assets";
const imgKeyboardArrowLeft = `${assetPathPrefix}/ca07975e5be988de.svg`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/256c3e6889a8aec5.svg`;
const imgLine1 = `${assetPathPrefix}/8feae8755c4ca1a7.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgUntitledMpMj26P2PKtcSjylJjcojw4XfvkPng = `${assetPathPrefix}/80fab8ecde56e9f3.png`;
const imgImageHLjYcFsJ0IoaW0NTuVk5M6MYkPng = `${assetPathPrefix}/a21029a0acb22e31.png`;
const imgImageUogE7QXiNtpUxTk6HwVt8VhOGfMPng = `${assetPathPrefix}/30d846c030cc74dc.png`;
const imgImageNgFQqKg2000RdLhcHi1FQphVaPng = `${assetPathPrefix}/015e95c5702989a3.png`;
const imgImageMeQdTkZ56BSvCcIgA2OQDcmnB9EPng = `${assetPathPrefix}/540dc034c06a75ac.png`;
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

export default function PagueMenos() {
  return (
    <div className="page-root" data-node-id="1884:2154" data-name="PagueMenos">
      <div className="page-stack" data-node-id="1884:2155">
        <SiteHeader />
        <main id="main-content" className="main-content case-main">
        <div className="case-content bg-[#fafafa] border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[36px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2157">
          <BackLink />
          <div className="case-title relative shrink-0 w-full" data-node-id="1884:2159" data-name="Container">
            <div className="case-title-text font-['Inter:Regular'] font-normal text-[#2b2b2b] text-[36px]" data-node-id="1884:2160">
              <h1 className="leading-[normal]">Pague Menos (Pharmacy) 2024</h1>
            </div>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[1234.7px] whitespace-pre-wrap" data-node-id="1884:2161">
            <p className="leading-[normal] mb-0 text-[22px]">{`The new online prescription submission functionality is now fully available on the PagueMenos website, allowing customers to easily upload their prescriptions and purchase medications securely. `}</p>
            <p className="leading-[normal] mb-0 text-[22px]">
              <br aria-hidden />
              {`You can explore this feature accessing the following link: `}
            </p>
            <p className="leading-[normal] mb-0 text-[22px]">​</p>
            <p className="text-[22px]">
              <span className="leading-[normal]">{`Real User Flow - `}</span>
              <a className="[text-underline-position:from-font] [word-break:break-word] cursor-pointer decoration-from-font decoration-solid font-['Poppins:Regular'] leading-[normal] not-italic underline" href="https://www.paguemenos.com.br/rivotril-0-25mg-com-30-comprimidos-psicotropicos-p-b1/p?idsku=97087 " target="_blank" rel="noopener noreferrer">
                <span className="[text-underline-position:from-font] decoration-from-font decoration-solid underline">
                  Buy Medications with Prescriptions
                </span>
              </a>
            </p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[min-content]" data-node-id="1884:2162">
            <p className="leading-[normal]">Problem</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2163">
            <p className="leading-[normal]">Users who wanted to purchase a prescription-controlled medication had to place an order for in-store pickup, but the process could be delayed due to queues and high customer volume.</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2164">
            <p className="leading-[normal]">After a resolution by ANVISA, such medications can now be sold online if they meet the necessary requirements, and Pague Menos aims to be ready for this.</p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[250.615px]" data-node-id="1884:2165">
            <p className="leading-[normal]">Working Method</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2166">
            <p className="leading-[normal]">Studies were conducted regarding RDC Regulation No. 812, dated August 31, 2023, and the legal requirements to understand viable solutions.</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2167">
            <p className="leading-[normal]">Companies in the same segment and other niches that require or allow the submission of online prescriptions for purchasing products were also analyzed.</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2168">
            <p className="leading-[normal]">{`This study enabled the creation of solution proposals that were discussed with the technical and business teams to understand feasible methods that meet both the company's and users' needs for implementing the new functionality.`}</p>
          </div>
          <div className="aspect-[792/130.6699981689453] relative shrink-0 w-full" data-node-id="1884:2169" data-name="Untitled → MpMJ26p2pKtcSjylJJCOJW4Xfvk.png">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[100.03%] left-0 max-w-none top-[-0.02%] w-full" src={imgUntitledMpMj26P2PKtcSjylJjcojw4XfvkPng} />
            </div>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[333.568px]" data-node-id="1884:2170">
            <p className="leading-[normal]">Testing and Validation</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2171">
            <p className="leading-[normal]">User testing was conducted to validate the created flow using the tool Maze, where 35 participants performed the action of adding a controlled medication to the cart, requiring the submission of a medical prescription before completing the process.</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[22px] w-[min-content]" data-node-id="1884:2172">
            <p className="leading-[normal]">The flow achieved a completion rate of over 80% and took less than 60 seconds. Considering the actions of filling in some details, uploading the prescription file, and a completely new functionality in the pharmaceutical market (only a few pharmacy groups do something similar), the result is deemed positive and suitable for implementation.</p>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[233.874px]" data-node-id="1884:2173">
            <p className="leading-[normal]">Implementation</p>
          </div>
          <div className="case-figure-row content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="1884:2174">
            <div className="case-fixed-figure content-stretch flex flex-col h-[299.77px] items-start p-[10px] relative shrink-0 w-[312px]" style={{aspectRatio: "312 / 299.77"}} data-node-id="1884:2175" data-name="Image → HLjYCFsJ0ioaW0nTuVk5M6MYk.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[100.01%] left-0 max-w-none top-[-0.01%] w-full" src={imgImageHLjYcFsJ0IoaW0NTuVk5M6MYkPng} />
              </div>
            </div>
            <div className="case-fixed-figure content-stretch flex flex-col h-[364.19px] items-start p-[10px] relative shrink-0 w-[263px]" style={{aspectRatio: "263 / 364.19"}} data-node-id="1884:2176" data-name="Image → UogE7qXiNtpUxTK6hwVt8VhOGfM.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImageUogE7QXiNtpUxTk6HwVt8VhOGfMPng} />
              </div>
            </div>
            <div className="case-fixed-figure content-stretch flex flex-col h-[365.75px] items-start p-[10px] relative shrink-0 w-[270px]" style={{aspectRatio: "270 / 365.75"}} data-node-id="1884:2177" data-name="Image → ngFQqKG2000RDLhcHi1FQphVA.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImageNgFQqKg2000RdLhcHi1FQphVaPng} />
              </div>
            </div>
            <div className="case-fixed-figure content-stretch flex flex-col h-[274px] items-start p-[10px] relative shrink-0 w-[322px]" style={{aspectRatio: "322 / 274"}} data-node-id="1884:2178" data-name="Image → MeQDTkZ56bSvCcIgA2oQDcmnB9E.png">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[99.98%] left-[-1.92%] max-w-none top-[0.13%] w-[104.46%]" src={imgImageMeQdTkZ56BSvCcIgA2OQDcmnB9EPng} />
              </div>
            </div>
          </div>
          <div className="case-section-title [word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal h-[44.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] w-[849.756px]" data-node-id="1884:2179">
            <p className="leading-[normal]">Online Prescription Submission for Medication Purchase</p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[min-content]" data-node-id="1884:2180">
            <p className="text-[22px]">
              <span className="leading-[normal]">This innovative functionality allows users to submit their prescriptions online, streamlining the process of purchasing medication. As a</span>
              <span className="[word-break:break-word] font-['Poppins:Bold'] leading-[normal] not-italic">{` cutting-edge solution`}</span>
              <span className="leading-[normal]">{`, only a few companies have implemented similar systems, making it a significant advancement in the `}</span>
              <span className="[word-break:break-word] font-['Poppins:Bold'] leading-[normal] not-italic">pharmaceutical industry</span>
              <span className="leading-[normal]">.</span>
            </p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[min-content]" data-node-id="1884:2181">
            <p className="text-[22px]">
              <span className="leading-[normal]">{`For PagueMenos, this feature was a `}</span>
              <span className="[word-break:break-word] font-['Poppins:Bold'] leading-[normal] not-italic">game-changer</span>
              <span className="leading-[normal]">{`, enhancing customer convenience and `}</span>
              <span className="[word-break:break-word] font-['Poppins:Bold'] leading-[normal] not-italic">accessibility</span>
              <span className="leading-[normal]">{`. By enabling users to upload prescriptions digitally, the company improved operational efficiency, reduced wait times, and ensured compliance with regulatory requirements. This solution not only modernized the purchasing experience but also reinforced PagueMenos' position as a leader in digital healthcare services.`}</span>
            </p>
          </div>
          <div className="case-prose [word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[0px] w-[min-content]" data-node-id="1884:2182">
            <p className="text-[22px]">
              <span className="leading-[normal]">{`Pague Menos is one of the `}</span>
              <span className="[word-break:break-word] font-['Poppins:Bold'] leading-[normal] not-italic">largest pharmacy</span>
              <span className="leading-[normal]">{` chains in Brazil, offering a range of pharmaceutical products, health and beauty items, and services like clinics inside their stores. It’s known for providing affordable medication and healthcare solutions across the country.`}</span>
            </p>
          </div>
        </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}