import { SiteHeader, SiteFooter, BackLink, SHOW_PENDING_CASES } from "../shared";
const assetPathPrefix = "/assets";
const imgProperty1PmFixoW = `${assetPathPrefix}/e1039441c180ffd0.png`;
const imgProperty1CdColor = `${assetPathPrefix}/377adcd26bcad174.png`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/adb38922557eaf59.svg`;
const imgLine1 = `${assetPathPrefix}/5dbf2952fe71df45.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgMoonSymbol = `${assetPathPrefix}/490236fe7c4ed58a.png`;
const imgArrowRight32 = `${assetPathPrefix}/2bf417bf998451d1.svg`;
const imgGroup = `${assetPathPrefix}/ee3ef5550cc93897.svg`;
const imgLogoClients = `${assetPathPrefix}/f6f8ad45b40a3be9.svg`;
const imgGroup1 = `${assetPathPrefix}/7f616b0ec82f2cb4.svg`;
const imgLogoClients1 = `${assetPathPrefix}/c889d4634d6f9cfa.svg`;
const imgGroup2 = `${assetPathPrefix}/aed31de475bb279c.svg`;
const imgGroup3 = `${assetPathPrefix}/f762b75a6abfb01c.svg`;
const imgVector = `${assetPathPrefix}/917d2e12ba7e80f5.svg`;
const imgVector1 = `${assetPathPrefix}/2cdeb1011dbf973e.svg`;
const imgVector2 = `${assetPathPrefix}/02514e6318947f8c.svg`;

type LogoClientsProps = {
  className?: string;
  property1?: "CD.Color" | "PMFixoW";
};

function LogoClients({ className, property1 = "PMFixoW" }: LogoClientsProps) {
  const isCdColor = property1 === "CD.Color";
  return (
    <div className={className || `relative w-[258px] ${isCdColor ? "h-[74px]" : "h-[90px]"}`} id={isCdColor ? "node-1672_14375" : "node-1835_32054"}>
      <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none size-full ${isCdColor ? "" : "mix-blend-plus-lighter"}`} src={isCdColor ? imgProperty1CdColor : imgProperty1PmFixoW} />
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
  property1?: "Dark";
};

function Logos({ className, property1 = "Dark" }: LogosProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="1897:1824">
      <div className="h-[62px] relative shrink-0 w-[40px]" data-node-id="1897:1819" data-name="MinhaLogo">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMinhaLogo} />
      </div>
      <div className="flex h-[40px] items-center justify-center relative shrink-0 w-0" data-node-id="1897:1820">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[40px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[0px] tracking-[4%] whitespace-nowrap" data-node-id="1897:1821">
        <p className="text-[28px]">
          <span className="[word-break:break-word] font-['Urbanist:Bold'] font-bold leading-[normal]">Gabriel</span>
          <span className="leading-[normal]">{` Fernández`}</span>
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="page-root" data-node-id="1884:2533" data-name="Projects">
      <div className="page-stack" data-node-id="1884:2534">
        <SiteHeader />
        <main id="main-content" className="main-content">
        <div className="content-stretch flex flex-col items-start py-[36px] relative shrink-0" data-node-id="1884:2536">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[36px] text-center w-full" data-node-id="1884:2537">
            <h1 className="leading-[normal]">Hey! Discover more about my work</h1>
          </div>
        </div>
        <div className="bg-[#2b2b2b] border-[#5bbcc6] border-b-4 border-solid content-stretch flex flex-col gap-[24px] items-start px-[60px] py-[36px] relative shrink-0 w-full" data-node-id="1884:2538">
          <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="1884:2539">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[32px] whitespace-nowrap" data-node-id="1884:2540">
              <p className="leading-[normal]">Currently - Since April 2025</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[36px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2541">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="1884:2542" data-name="Content">
              <LogoClients className="aspect-[367/106] relative shrink-0 w-full" property1="CD.Color" />
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2544">
                <p className="leading-[normal]">{`Chamber of Deputies (Government) `}</p>
              </div>
              <div className="content-stretch flex items-start relative shrink-0" data-node-id="1884:2545">
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2546">
                  <p className="leading-[normal]">Brazil</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="1884:2547" data-name="Content">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--static\/body-large\/font,'Roboto:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[length:var(--static\/body-large\/size,16px)] tracking-[var(--static\/body-large\/tracking,0.5px)] w-[476px]" data-node-id="1884:2548" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[var(--static\/body-large\/line-height,24px)]">Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility, Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility, Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility</p>
              </div>
              <a href="/projects/cd" aria-label="Read about Chamber of Deputies" className="bg-[#326f76] content-stretch cursor-pointer flex gap-[8px] h-[48px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--value\/xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2549" data-name="CTA">
                <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2549;1719:18891" data-name="Text Input">
                  <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[22px] text-left whitespace-nowrap" data-node-id="I1884:2549;1719:18892">
                    <p className="leading-[normal]">Read About</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2549;1719:18893" data-name="Arrow.32">
                  <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2549;1719:18893;1237:874" data-name="Arrow Right - 32">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pt-[40px] relative shrink-0" data-node-id="1884:2550">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[32px] text-center whitespace-nowrap" data-node-id="1884:2551">
            <p className="leading-[normal]">Clients and Projects I colaborated in the last 5 years</p>
          </div>
        </div>
        <div className="bg-[#2b2b2b] border-[#5bbcc6] border-b-4 border-solid content-stretch flex flex-col gap-[54px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2552">
          <div className="content-stretch flex gap-[54px] items-start relative shrink-0 w-full" data-node-id="1884:2553">
            <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="1884:2554">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2555" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2556">
                  <LogoClients className="h-[42px] relative shrink-0 w-[120px]" />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2558">
                  <p className="leading-[normal]">Pague Menos (Pharmacy) 2024</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[min-content]" data-node-id="1884:2559">
                  <p className="leading-[normal]">Create a new flow for users to purchase a prescription-controlled medication.</p>
                </div>
                <a href="/projects/pague-menos" aria-label="Read about Pague Menos" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2560" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2560;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2560;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2560;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2560;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2561">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2562" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2563">
                  <div className="h-[42px] overflow-clip relative shrink-0 w-[182px]" data-node-id="1884:2564" data-name="Logo.Clients">
                    <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2564;1835:32061" data-name="svg-2020700129_3834">
                      <div className="absolute inset-[0.26%_0]" data-node-id="I1884:2564;1835:32062" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2565">
                  <p className="leading-[normal]">Electrolux (Home Applience) 2023</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[min-content]" data-node-id="1884:2566">
                  <p className="leading-[normal]">Both ux design and ux writing applied to improve the experience in the contact page.</p>
                </div>
                <a href="/projects/electrolux" aria-label="Read about Electrolux" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2567" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2567;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2567;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2567;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2567;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2568">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2569" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2570">
                  <div className="h-[42px] relative shrink-0 w-[226px]" data-node-id="1884:2571" data-name="Logo.Clients">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients} />
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2572">
                  <p className="leading-[normal]">Chatuba (Houseware) 2022</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[min-content]" data-node-id="1884:2573">
                  <p className="leading-[normal]">A complete redesign of the website using the VTEX technology to improve user experience.</p>
                </div>
                <a href="/projects/chatuba" aria-label="Read about Chatuba" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2574" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2574;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2574;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2574;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2574;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          {SHOW_PENDING_CASES && (<div className="content-stretch flex gap-[54px] items-start relative shrink-0 w-full" data-node-id="1884:2575">
            <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="1884:2576">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2577" data-name="Content">
                <div className="content-stretch flex h-[42px] items-center relative shrink-0" data-node-id="1884:2578">
                  <div className="h-[32px] overflow-clip relative shrink-0 w-[218px]" data-node-id="1884:2579" data-name="Logo.Clients">
                    <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2579;1835:32072" data-name="svg11541436345">
                      <div className="absolute inset-[0.02%_0]" data-node-id="I1884:2579;1835:32073" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2580">
                  <p className="leading-[normal]">Mis Beneficios (Marketplace) 2022</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[389px]" data-node-id="1884:2581">
                  <p className="leading-[normal]">VTEX technology to enhance user experience during exploration and purchasing processes.</p>
                </div>
                <a href="/projects/mis" aria-label="Read about Mis" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2582" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2582;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2582;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2582;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2582;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2583">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2584" data-name="Content">
                <div className="h-[42px] overflow-clip relative shrink-0 w-[179px]" data-node-id="1884:2585" data-name="Logo.Clients">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients1} />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2586">
                  <p className="leading-[normal]">Bar Aberto (Bevarage) 2022</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[346px]" data-node-id="1884:2587">
                  <p className="leading-[normal]">Not only with ecommerce features but also a blog section to show different content.</p>
                </div>
                <a href="/projects/bar" aria-label="Read about Bar" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2588" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2588;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2588;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2588;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2588;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2589">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2590" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2591">
                  <div className="h-[41.916px] overflow-clip relative shrink-0 w-[258px]" data-node-id="1884:2592" data-name="Logo.Clients">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[33.143px] left-1/2 overflow-clip top-[calc(50%-0.39px)] w-[204px]" data-node-id="I1884:2592;1835:32080" data-name="uPARsufKRz0GXmKRikPpxaFJ9M.svg">
                      <div className="absolute contents inset-[0_71.84%_0_0]" data-node-id="I1884:2592;1835:32081" data-name="Clip path group">
                        <div className="absolute inset-[0_71.84%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[57.45px_33.143px]" data-node-id="I1884:2592;1835:32084" style={{ maskImage: `url("${imgGroup2}")` }} data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
                        </div>
                      </div>
                      <div className="absolute inset-[0.86%_71.98%_0.86%_0.14%]" data-node-id="I1884:2592;1835:32097" data-name="Vector">
                        <div className="absolute inset-[-0.88%_-0.5%]">
                          <img alt="" className="block max-w-none size-full" src={imgVector} />
                        </div>
                      </div>
                      <div className="absolute inset-[27.35%_51.14%_27.23%_37.13%]" data-node-id="I1884:2592;1835:32098" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                      </div>
                      <div className="absolute inset-[25.86%_0.13%_25.86%_48.83%]" data-node-id="I1884:2592;1835:32099" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2593">
                  <p className="leading-[normal]">{`DeGuns (Guns & Apperel) 2021`}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#fafafa] text-[16px] w-[min-content]" data-node-id="1884:2594">
                  <p className="leading-[normal]">Usage of the VTEX Tecnology to improve the puerchasing process and design elements.</p>
                </div>
                <a href="/projects/dg" aria-label="Read about DG" className="bg-[#2b2b2b] border-2 border-[#fafafa] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2595" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2595;1724:19499" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2595;1724:19500">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2595;1724:19501" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2595;1724:19501;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>)}
        </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}