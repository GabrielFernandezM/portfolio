import { SiteHeader, SiteFooter, BackLink, SHOW_PENDING_CASES } from "../shared";
const assetPathPrefix = "/assets";
const imgProperty1PmFixo = `${assetPathPrefix}/d12254370531e123.png`;
const imgProperty1CdColor = `${assetPathPrefix}/377adcd26bcad174.png`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/256c3e6889a8aec5.svg`;
const imgLine1 = `${assetPathPrefix}/8feae8755c4ca1a7.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgSvg1929624160690 = `${assetPathPrefix}/f21c22f7c7a9a6ac.svg`;
const imgArrowRight32 = `${assetPathPrefix}/2bf417bf998451d1.svg`;
const imgArrowRight33 = `${assetPathPrefix}/a9cb794f8def8760.svg`;
const imgGroup = `${assetPathPrefix}/b591da9b015305fa.svg`;
const imgLogoClients = `${assetPathPrefix}/bd0e7e8248ea251d.svg`;
const imgGroup1 = `${assetPathPrefix}/12498e6716dc1339.svg`;
const imgLogoClients1 = `${assetPathPrefix}/f4af3c4b1f90c134.svg`;
const imgGroup2 = `${assetPathPrefix}/3f6cb0d09a7fe57f.svg`;
const imgGroup3 = `${assetPathPrefix}/df3b42fb940a8304.svg`;
const imgVector = `${assetPathPrefix}/7aaa5c5dc48126bc.svg`;
const imgVector1 = `${assetPathPrefix}/8415f6e8f203d845.svg`;
const imgVector2 = `${assetPathPrefix}/1ad13795973b828e.svg`;

type LogoClientsProps = {
  className?: string;
  property1?: "CD.Color" | "PMFixo";
};

function LogoClients({ className, property1 = "PMFixo" }: LogoClientsProps) {
  const isCdColor = property1 === "CD.Color";
  return (
    <div className={className || `relative w-[258px] ${isCdColor ? "h-[74px]" : "h-[90px]"}`} id={isCdColor ? "node-1672_14375" : "node-1835_31969"}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={isCdColor ? imgProperty1CdColor : imgProperty1PmFixo} />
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

export default function Projects() {
  return (
    <div className="page-root" data-node-id="1884:2089" data-name="Projects">
      <div className="page-stack" data-node-id="1884:2090">
        <SiteHeader />
        <main id="main-content" className="main-content">
        <div className="content-stretch flex flex-col items-start py-[36px] relative shrink-0" data-node-id="1884:2092">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#006d77] text-[36px] text-center w-full" data-node-id="1884:2093">
            <h1 className="leading-[normal]">Hey! Discover more about my work</h1>
          </div>
        </div>
        <div className="bg-[#fafafa] border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[24px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2094">
          <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="1884:2095">
            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] whitespace-nowrap" data-node-id="1884:2096">
              <p className="leading-[normal]">Currently - Since April 2025</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[54px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2097">
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1884:2098" data-name="Content">
              <LogoClients className="aspect-[367/106] relative shrink-0 w-full" property1="CD.Color" />
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2100">
                <p className="leading-[normal]">{`Chamber of Deputies (Government) `}</p>
              </div>
              <div className="content-stretch flex items-start relative shrink-0" data-node-id="1884:2101">
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2102">
                  <p className="leading-[normal]">Brazil</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="1884:2103" data-name="Content">
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--static\/body-large\/font,'Roboto:Regular')] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[length:var(--static\/body-large\/size,16px)] tracking-[var(--static\/body-large\/tracking,0.5px)] w-[476px]" data-node-id="1884:2104" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[var(--static\/body-large\/line-height,24px)]">Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility, Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility, Working as a exclusive UX/UI Designer allocated to SEUSO, the division responsible for User Experience and Accessibility</p>
              </div>
              <a href="/projects/cd" aria-label="Read about Chamber of Deputies" className="bg-[#00545c] content-stretch cursor-pointer flex gap-[8px] h-[48px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--value\/xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2105" data-name="CTA">
                <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2105;1717:18537" data-name="Text Input">
                  <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[22px] text-left whitespace-nowrap" data-node-id="I1884:2105;1717:18538">
                    <p className="leading-[normal]">Read About</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2105;1719:18675" data-name="Arrow.32">
                  <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2105;1719:18675;1237:874" data-name="Arrow Right - 32">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight32} />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pt-[40px] relative shrink-0" data-node-id="1884:2106">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[32px] text-center whitespace-nowrap" data-node-id="1884:2107">
            <p className="leading-[normal]">Clients and Projects I colaborated in the last 5 years</p>
          </div>
        </div>
        <div className="bg-[#fafafa] border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[54px] items-start px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2108">
          <div className="content-stretch flex gap-[54px] items-start relative shrink-0 w-full" data-node-id="1884:2109">
            <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="1884:2110">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2111" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2112">
                  <LogoClients className="h-[42px] relative shrink-0 w-[120px]" />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2114">
                  <p className="leading-[normal]">{`Pague Menos (Pharmacy) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[min-content]" data-node-id="1884:2115">
                  <p className="leading-[normal]">Create a new flow for users to purchase a prescription-controlled medication.</p>
                </div>
                <a href="/projects/pague-menos" aria-label="Read about Pague Menos" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2116" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2116;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2116;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2116;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2116;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2117">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2118" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2119">
                  <div className="h-[42px] overflow-clip relative shrink-0 w-[182px]" data-node-id="1884:2120" data-name="Logo.Clients">
                    <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2120;1835:31976" data-name="svg-2020700129_3834">
                      <div className="absolute inset-[0.26%_0]" data-node-id="I1884:2120;1835:31977" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2121">
                  <p className="leading-[normal]">{`Electrolux (Home Applience) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[min-content]" data-node-id="1884:2122">
                  <p className="leading-[normal]">Both ux design and ux writing applied to improve the experience in the contact page.</p>
                </div>
                <a href="/projects/electrolux" aria-label="Read about Electrolux" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2123" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2123;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2123;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2123;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2123;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2124">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2125" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2126">
                  <div className="h-[42.075px] relative shrink-0 w-[226px]" data-node-id="1884:2127" data-name="Logo.Clients">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients} />
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2128">
                  <p className="leading-[normal]">{`Chatuba (Houseware) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[min-content]" data-node-id="1884:2129">
                  <p className="leading-[normal]">A complete redesign of the website using the VTEX technology to improve user experience.</p>
                </div>
                <a href="/projects/chatuba" aria-label="Read about Chatuba" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2130" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2130;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2130;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2130;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2130;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          {SHOW_PENDING_CASES && (<div className="content-stretch flex gap-[54px] items-start relative shrink-0 w-full" data-node-id="1884:2131">
            <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="1884:2132">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2133" data-name="Content">
                <div className="content-stretch flex h-[42px] items-center relative shrink-0" data-node-id="1884:2134">
                  <div className="h-[32px] overflow-clip relative shrink-0 w-[218px]" data-node-id="1884:2135" data-name="Logo.Clients">
                    <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2135;1835:31981" data-name="svg11541436345">
                      <div className="absolute inset-[0.02%_0]" data-node-id="I1884:2135;1835:31982" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2136">
                  <p className="leading-[normal]">{`Mis Beneficios (Marketplace) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[399px]" data-node-id="1884:2137">
                  <p className="leading-[normal]">VTEX technology to enhance user experience during exploration and purchasing processes.</p>
                </div>
                <a href="/projects/mis" aria-label="Read about Mis" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2138" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2138;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2138;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2138;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2138;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2139">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2140" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2141">
                  <div className="h-[42px] overflow-clip relative shrink-0 w-[180px]" data-node-id="1884:2142" data-name="Logo.Clients">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients1} />
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2143">
                  <p className="leading-[normal]">{`Bar Aberto (Bevarage) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[min-content]" data-node-id="1884:2144">
                  <p className="leading-[normal]">Not only with ecommerce features but also a blog section to show different content.</p>
                </div>
                <a href="/projects/bar" aria-label="Read about Bar" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2145" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2145;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2145;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2145;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2145;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="1884:2146">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-node-id="1884:2147" data-name="Content">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="1884:2148">
                  <div className="h-[42px] overflow-clip relative shrink-0 w-[258px]" data-node-id="1884:2149" data-name="Logo.Clients">
                    <div className="absolute contents inset-[0_71.84%_0_0]" data-node-id="I1884:2149;1835:31999" data-name="Clip path group">
                      <div className="absolute inset-[0_71.84%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[72.658px_42px]" data-node-id="I1884:2149;1835:32002" style={{ maskImage: `url("${imgGroup2}")` }} data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
                      </div>
                    </div>
                    <div className="absolute inset-[0.86%_71.98%_0.86%_0.14%]" data-node-id="I1884:2149;1835:32015" data-name="Vector">
                      <div className="absolute inset-[-0.69%_-0.4%]">
                        <img alt="" className="block max-w-none size-full" src={imgVector} />
                      </div>
                    </div>
                    <div className="absolute inset-[27.35%_51.14%_27.23%_37.13%]" data-node-id="I1884:2149;1835:32016" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                    </div>
                    <div className="absolute inset-[25.86%_0.13%_25.86%_48.83%]" data-node-id="I1884:2149;1835:32017" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2150">
                  <p className="leading-[normal]">{`DeGuns (Guns & Apperel) `}</p>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Poppins:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[16px] w-[min-content]" data-node-id="1884:2151">
                  <p className="leading-[normal]">Usage of the VTEX Tecnology to improve the puerchasing process and design elements.</p>
                </div>
                <a href="/projects/dg" aria-label="Read about DG" className="bg-[#fafafa] border-2 border-[#00545c] border-solid content-stretch cursor-pointer flex gap-[8px] h-[40px] items-center justify-center px-[var(--value\/s,16px)] py-[var(--xs,8px)] relative rounded-[4px] shrink-0 w-full" data-node-id="1884:2152" data-name="CTA">
                  <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-node-id="I1884:2152;1721:19408" data-name="Text Input">
                    <div className="[word-break:break-word] flex flex-col font-['Poppins:Medium'] justify-end leading-[0] not-italic relative shrink-0 text-[#00545c] text-[16px] text-left whitespace-nowrap" data-node-id="I1884:2152;1721:19409">
                      <p className="leading-[normal]">Read About</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1884:2152;1721:19410" data-name="Arrow.32">
                    <div className="relative shrink-0 size-[32px]" data-node-id="I1884:2152;1721:19410;1237:874" data-name="Arrow Right - 32">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight33} />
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