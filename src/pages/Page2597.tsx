import { SiteHeader, SiteFooter, BackLink } from "../shared";
const assetPathPrefix = "/assets";
const imgProperty1VixBlack = `${assetPathPrefix}/5607a56b846cf777.png`;
const imgProperty1SbdBlack = `${assetPathPrefix}/4e0d70fe1ba8f09e.png`;
const imgProperty1PagueMenosBlack = `${assetPathPrefix}/d12254370531e123.png`;
const imgProperty1CdBlack = `${assetPathPrefix}/92269c6be7f67f19.png`;
const imgProperty1TataBlack = `${assetPathPrefix}/743827cf56ee2c88.svg`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/256c3e6889a8aec5.svg`;
const imgLine1 = `${assetPathPrefix}/8feae8755c4ca1a7.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgChatGptImage1DeSetDe20261030111 = `${assetPathPrefix}/f671d3c071caed52.png`;
const imgSvg1929624160690 = `${assetPathPrefix}/f21c22f7c7a9a6ac.svg`;
const imgEllipse2 = `${assetPathPrefix}/a294e26484a52939.svg`;
const imgGroup = `${assetPathPrefix}/8f87331fb73a6605.svg`;
const imgLogoClients = `${assetPathPrefix}/446990f62fb2de83.svg`;
const imgLogoClients1 = `${assetPathPrefix}/90d9c977e7e14784.svg`;
const imgGroup1 = `${assetPathPrefix}/273ad0023141b26e.svg`;
const imgGroup2 = `${assetPathPrefix}/3f6cb0d09a7fe57f.svg`;
const imgGroup3 = `${assetPathPrefix}/09388dc038a70df2.svg`;
const imgVector = `${assetPathPrefix}/7aaa5c5dc48126bc.svg`;
const imgVector1 = `${assetPathPrefix}/8415f6e8f203d845.svg`;
const imgVector2 = `${assetPathPrefix}/1ad13795973b828e.svg`;

type LogoClientsProps = {
  className?: string;
  property1?: "Vix.Black" | "PagueMenos.Black" | "CD.Black" | "SBD.Black" | "Tata.Black";
};

function LogoClients({ className, property1 = "Vix.Black" }: LogoClientsProps) {
  const isCdBlack = property1 === "CD.Black";
  const isPagueMenosBlack = property1 === "PagueMenos.Black";
  const isSbdBlack = property1 === "SBD.Black";
  const isTataBlack = property1 === "Tata.Black";
  return (
    <div className={className || `relative ${isTataBlack ? "h-[62px] w-[92px]" : isCdBlack ? "h-[73px] w-[258px]" : isPagueMenosBlack ? "h-[90px] w-[258px]" : isSbdBlack ? "h-[41px] w-[258px]" : "h-[106px] w-[212px]"}`} id={isTataBlack ? "node-1682_15154" : isCdBlack ? "node-1672_14373" : isPagueMenosBlack ? "node-1672_14276" : isSbdBlack ? "node-1672_14291" : "node-1672_14273"}>
      {["Vix.Black", "PagueMenos.Black", "CD.Black", "Tata.Black"].includes(property1) && <img alt="" className={`absolute inset-0 max-w-none size-full ${isTataBlack ? "block" : "object-cover pointer-events-none"}`} src={isTataBlack ? imgProperty1TataBlack : isCdBlack ? imgProperty1CdBlack : isPagueMenosBlack ? imgProperty1PagueMenosBlack : imgProperty1VixBlack} />}
      {isSbdBlack && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[190.77%] left-0 max-w-none top-[-44.62%] w-[100.49%]" src={imgProperty1SbdBlack} />
        </div>
      )}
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

export default function Home() {
  return (
    <div className="page-root" data-node-id="1884:2597" data-name="Home">
      <div className="page-stack" data-node-id="1884:2598">
        <SiteHeader />
        <main id="main-content" className="main-content">
        <div className="border-[#006d77] border-b-4 border-solid content-stretch flex flex-col items-start pt-[40px] px-[60px] relative shrink-0 w-full" data-node-id="1884:2600">
          <div className="hero-row content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="1884:2601">
            <div className="hero-ellipse absolute h-[286px] left-[810px] top-[244px] w-[496px]" data-node-id="1884:2602">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center leading-[0] min-w-px relative" data-node-id="1884:2603">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="1884:2604">
                <p className="[word-break:break-word] col-1 font-['Urbanist:Regular'] font-normal leading-[normal] ml-0 mt-0 relative row-1 text-[#2b2b2b] text-[28px] whitespace-nowrap" data-node-id="1884:2605">
                  Hello!
                </p>
              </div>
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--static\/body-large\/font,'Roboto:Regular')] font-normal justify-center min-w-full relative shrink-0 text-[0px] text-black tracking-[var(--static\/body-large\/tracking,0.5px)] w-[min-content]" data-node-id="1884:2606" style={{ fontVariationSettings: '"wdth" 100' }}>
                <h1 className="font-['Urbanist:SemiBold'] font-semibold text-[95.566px] tracking-[-1.5%]">
                  <span className="leading-none text-[#2b2b2b]">I’m</span>
                  <span className="leading-none text-[#171717]">{` `}</span>
                  <span className="leading-none text-[#006d77]">Gabriel</span>
                  <span className="leading-none text-[#151515]">,</span>
                  <span className="leading-none text-[#171717]">
                    <br aria-hidden />
                  </span>
                  <span className="leading-none text-[#2b2b2b]">UX/UI Designer</span>
                </h1>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center relative shrink-0 text-[#2b2b2b] text-[28px] w-[635px]" data-node-id="1884:2607">
                <p className="leading-[normal]">a User Experience Designer and Writer who combines a background in communication and marketing with design principles to create intuitive and accessibile experiences to solve user needs.</p>
              </div>
            </div>
            <div className="hero-photo h-[530px] relative shrink-0 w-[353px]" data-node-id="1884:2608" data-name="ChatGPT Image 1 de set. de 2026, 10_30_11 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="Gabriel Fernández" className="absolute h-[83.38%] left-[-15.12%] max-w-none top-[16.6%] w-[126.59%]" src={imgChatGptImage1DeSetDe20261030111} />
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#006d77] border-b-4 border-solid content-stretch flex flex-col gap-[40px] items-center px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2609">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[36px] whitespace-nowrap" data-node-id="1884:2610">
            <p className="leading-[normal]">{`Companies I've had the privilage to work with`}</p>
          </div>
          <div className="client-row content-stretch flex gap-[36px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2611">
            <a className="logo-link" href="/projects/cd" aria-label="Chamber of Deputies">
              <LogoClients className="block cursor-pointer h-[73px] relative shrink-0 w-[258px]" property1="CD.Black" />
            </a>
            <a className="logo-link" href="/projects/pague-menos" aria-label="Pague Menos">
              <LogoClients className="block cursor-pointer h-[73px] relative shrink-0 w-[209px]" property1="PagueMenos.Black" />
            </a>
            <a href="/projects/electrolux" aria-label="Read about Electrolux" className="block cursor-pointer h-[53px] overflow-clip relative shrink-0 w-[231px]" data-node-id="1884:2614" data-name="Logo.Clients">
              <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2614;1672:14370" data-name="svg-2020700129_3834">
                <div className="absolute inset-[0.26%_0]" data-node-id="I1884:2614;1672:14371" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </a>
            <LogoClients className="h-[85px] relative shrink-0 w-[169px]" />
            <a href="/projects/bar" aria-label="Read about Bar" className="block cursor-pointer h-[53px] overflow-clip relative shrink-0 w-[228px]" data-node-id="1884:2616" data-name="Logo.Clients">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients} />
            </a>
          </div>
          <div className="client-row content-stretch flex gap-[36px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2617">
            <LogoClients className="h-[41px] relative shrink-0 w-[258px]" property1="SBD.Black" />
            <a href="/projects/chatuba" aria-label="Read about Chatuba" className="block cursor-pointer h-[42px] relative shrink-0 w-[226px]" data-node-id="1884:2619" data-name="Logo.Clients">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients1} />
            </a>
            <a href="/projects/mis" aria-label="Read about Mis" className="block cursor-pointer h-[35px] overflow-clip relative shrink-0 w-[236px]" data-node-id="1884:2620" data-name="Logo.Clients">
              <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2620;1671:799" data-name="svg11541436345">
                <div className="absolute inset-[0.02%_0]" data-node-id="I1884:2620;1671:800" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                </div>
              </div>
            </a>
            <LogoClients className="h-[62px] relative shrink-0 w-[92px]" property1="Tata.Black" />
            <a href="/projects/dg" aria-label="Read about DG" className="block cursor-pointer h-[42px] overflow-clip relative shrink-0 w-[258px]" data-node-id="1884:2622" data-name="Logo.Clients">
              <div className="absolute contents inset-[0_71.84%_0_0]" data-node-id="I1884:2622;1671:814" data-name="Clip path group">
                <div className="absolute inset-[0_71.84%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[72.658px_42px]" data-node-id="I1884:2622;1671:817" style={{ maskImage: `url("${imgGroup2}")` }} data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
                </div>
              </div>
              <div className="absolute inset-[0.86%_71.98%_0.86%_0.14%]" data-node-id="I1884:2622;1671:830" data-name="Vector">
                <div className="absolute inset-[-0.69%_-0.4%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector} />
                </div>
              </div>
              <div className="absolute inset-[27.35%_51.14%_27.23%_37.13%]" data-node-id="I1884:2622;1671:831" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
              <div className="absolute inset-[25.86%_0.13%_25.86%_48.83%]" data-node-id="I1884:2622;1671:832" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
              </div>
            </a>
          </div>
        </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}