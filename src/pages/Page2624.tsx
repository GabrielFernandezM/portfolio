import { SiteHeader, SiteFooter, BackLink } from "../shared";
const assetPathPrefix = "/assets";
const imgProperty1VixWhite = `${assetPathPrefix}/b59208a50378b895.png`;
const imgProperty1SbdWhite = `${assetPathPrefix}/1268e9a9f5ee600d.png`;
const imgProperty1CdWhite = `${assetPathPrefix}/263d7d1f813ad1ba.png`;
const imgProperty1TataWhite = `${assetPathPrefix}/59d6a7aaf35efa35.svg`;
const imgMailBEc91W5V0LJv2XslUqjsDolfMgPng = `${assetPathPrefix}/f1419f465f5d0573.png`;
const imgMinhaLogo = `${assetPathPrefix}/adb38922557eaf59.svg`;
const imgLine1 = `${assetPathPrefix}/5dbf2952fe71df45.svg`;
const imgLinkedinJWnH8UqH4MdXbpKsaBwNc0CuzQPng = `${assetPathPrefix}/a9dc5a9871e8a09a.png`;
const imgMoonSymbol = `${assetPathPrefix}/490236fe7c4ed58a.png`;
const imgChatGptImage1DeSetDe20261030112 = `${assetPathPrefix}/f671d3c071caed52.png`;
const imgImage24212 = `${assetPathPrefix}/e1039441c180ffd0.png`;
const imgEllipse2 = `${assetPathPrefix}/6d988c9149b2f650.svg`;
const imgGroup = `${assetPathPrefix}/a60fe9f40e6a9b26.svg`;
const imgLogoClients = `${assetPathPrefix}/30e649c8464417d2.svg`;
const imgLogoClients1 = `${assetPathPrefix}/cf277f40deae98bf.svg`;
const imgGroup1 = `${assetPathPrefix}/67643bb0842709a6.svg`;
const imgGroup2 = `${assetPathPrefix}/aed31de475bb279c.svg`;
const imgGroup3 = `${assetPathPrefix}/f762b75a6abfb01c.svg`;
const imgVector = `${assetPathPrefix}/917d2e12ba7e80f5.svg`;
const imgVector1 = `${assetPathPrefix}/2cdeb1011dbf973e.svg`;
const imgVector2 = `${assetPathPrefix}/02514e6318947f8c.svg`;

type LogoClientsProps = {
  className?: string;
  property1?: "Vix.White" | "SBD White" | "CD.White" | "Tata.White";
};

function LogoClients({ className, property1 = "Vix.White" }: LogoClientsProps) {
  const isCdWhite = property1 === "CD.White";
  const isSbdWhite = property1 === "SBD White";
  const isTataWhite = property1 === "Tata.White";
  return (
    <div className={className || `relative ${isTataWhite ? "h-[62px] w-[92px]" : isCdWhite ? "h-[73px] w-[258px]" : isSbdWhite ? "h-[43px] w-[258px]" : "h-[106px] w-[212px]"}`} id={isTataWhite ? "node-1682_15155" : isCdWhite ? "node-1672_14286" : isSbdWhite ? "node-1672_14290" : "node-1672_14272"}>
      <img alt="" className={`absolute inset-0 max-w-none size-full ${isTataWhite ? "block" : "object-cover pointer-events-none"}`} src={isTataWhite ? imgProperty1TataWhite : isCdWhite ? imgProperty1CdWhite : isSbdWhite ? imgProperty1SbdWhite : imgProperty1VixWhite} />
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

export default function Home() {
  return (
    <div className="page-root" data-node-id="1884:2624" data-name="Home">
      <div className="page-stack" data-node-id="1884:2625">
        <SiteHeader />
        <main id="main-content" className="main-content">
        <div className="border-[#5bbcc6] border-b-4 border-solid content-stretch flex flex-col items-start pt-[40px] px-[60px] relative shrink-0 w-full" data-node-id="1884:2627">
          <div className="hero-row content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="1884:2628">
            <div className="hero-ellipse absolute h-[312px] left-[810px] top-[218px] w-[541px]" data-node-id="1884:2629">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center leading-[0] min-w-px relative" data-node-id="1884:2630">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="1884:2631">
                <p className="[word-break:break-word] col-1 font-['Urbanist:Regular'] font-normal leading-[normal] ml-0 mt-0 relative row-1 text-[#fafafa] text-[28px] whitespace-nowrap" data-node-id="1884:2632">
                  Hello!
                </p>
              </div>
              <div className="[word-break:break-word] flex flex-col font-[family-name:var(--static\/body-large\/font,'Roboto:Regular')] font-normal justify-center min-w-full relative shrink-0 text-[0px] text-black tracking-[var(--static\/body-large\/tracking,0.5px)] w-[min-content]" data-node-id="1884:2633" style={{ fontVariationSettings: '"wdth" 100' }}>
                <h1 className="font-['Urbanist:SemiBold'] font-semibold text-[95.566px] tracking-[-1.5%]">
                  <span className="leading-none text-[#fafafa]">I’m</span>
                  <span className="leading-none text-[#171717]">{` `}</span>
                  <span className="leading-none text-[#5bbcc6]">Gabriel</span>
                  <span className="leading-none text-[#fafafa]">,</span>
                  <span className="leading-none text-[#171717]">
                    <br aria-hidden />
                  </span>
                  <span className="leading-none text-[#fafafa]">UX/UI Designer</span>
                </h1>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Regular'] font-normal justify-center relative shrink-0 text-[#fafafa] text-[28px] w-[635px]" data-node-id="1884:2634">
                <p className="leading-[normal]">a User Experience Designer and Writer who combines a background in communication and marketing with design principles to create intuitive and accessibile experiences to solve user needs.</p>
              </div>
            </div>
            <div className="hero-photo h-[530px] relative shrink-0 w-[353px]" data-node-id="1895:2653" data-name="ChatGPT Image 1 de set. de 2026, 10_30_11 2">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="Gabriel Fernández" className="absolute h-[83.38%] left-[-15.12%] max-w-none top-[16.6%] w-[126.59%]" src={imgChatGptImage1DeSetDe20261030112} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#2b2b2b] border-[#5bbcc6] border-b-4 border-solid content-stretch flex flex-col gap-[48px] items-center px-[60px] py-[40px] relative shrink-0 w-full" data-node-id="1884:2636">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#fafafa] text-[36px] whitespace-nowrap" data-node-id="1884:2637">
            <p className="leading-[normal]">{`Companies I've had the privilage to work with`}</p>
          </div>
          <div className="client-row content-stretch flex gap-[36px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2638">
            <a className="logo-link" href="/projects/cd" aria-label="Chamber of Deputies">
              <LogoClients className="block cursor-pointer h-[73px] relative shrink-0 w-[258px]" property1="CD.White" />
            </a>
            <div className="h-[73px] relative shrink-0 w-[209px]" data-node-id="1884:2640" data-name="Logo.Clients">
              <a href="/projects/pague-menos" aria-label="Read about Pague Menos" className="absolute block cursor-pointer inset-0" data-node-id="I1884:2640;1672:14274" data-name="image 242 (1) 2">
                <img alt="" className="absolute inset-0 max-w-none mix-blend-plus-lighter object-cover pointer-events-none size-full" src={imgImage24212} />
              </a>
            </div>
            <a href="/projects/electrolux" aria-label="Read about Electrolux" className="block cursor-pointer h-[53px] overflow-clip relative shrink-0 w-[231px]" data-node-id="1884:2641" data-name="Logo.Clients">
              <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2641;1672:14280" data-name="svg-2020700129_3834">
                <div className="absolute inset-[0.26%_0]" data-node-id="I1884:2641;1672:14281" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </a>
            <LogoClients className="h-[85px] relative shrink-0 w-[169px]" />
            <a href="/projects/bar" aria-label="Read about Bar" className="block cursor-pointer h-[53px] overflow-clip relative shrink-0 w-[228px]" data-node-id="1884:2643" data-name="Logo.Clients">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients} />
            </a>
          </div>
          <div className="client-row content-stretch flex gap-[36px] items-center justify-center relative shrink-0 w-full" data-node-id="1884:2644">
            <LogoClients className="h-[43px] relative shrink-0 w-[258px]" property1="SBD White" />
            <a href="/projects/chatuba" aria-label="Read about Chatuba" className="block cursor-pointer h-[42px] relative shrink-0 w-[226px]" data-node-id="1884:2646" data-name="Logo.Clients">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogoClients1} />
            </a>
            <a href="/projects/mis" aria-label="Read about Mis" className="block cursor-pointer h-[35px] overflow-clip relative shrink-0 w-[236px]" data-node-id="1884:2647" data-name="Logo.Clients">
              <div className="absolute inset-0 overflow-clip" data-node-id="I1884:2647;1672:14306" data-name="svg11541436345">
                <div className="absolute inset-[0.02%_0]" data-node-id="I1884:2647;1672:14307" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                </div>
              </div>
            </a>
            <LogoClients className="h-[62px] relative shrink-0 w-[92px]" property1="Tata.White" />
            <a href="/projects/dg" aria-label="Read about DG" className="block cursor-pointer h-[41.916px] overflow-clip relative shrink-0 w-[258px]" data-node-id="1884:2649" data-name="Logo.Clients">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[33.143px] left-1/2 overflow-clip top-[calc(50%-0.39px)] w-[204px]" data-node-id="I1884:2649;1672:14319" data-name="uPARsufKRz0GXmKRikPpxaFJ9M.svg">
                <div className="absolute contents inset-[0_71.84%_0_0]" data-node-id="I1884:2649;1672:14320" data-name="Clip path group">
                  <div className="absolute inset-[0_71.84%_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[57.45px_33.143px]" data-node-id="I1884:2649;1672:14323" style={{ maskImage: `url("${imgGroup2}")` }} data-name="Group">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
                  </div>
                </div>
                <div className="absolute inset-[0.86%_71.98%_0.86%_0.14%]" data-node-id="I1884:2649;1672:14336" data-name="Vector">
                  <div className="absolute inset-[-0.88%_-0.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector} />
                  </div>
                </div>
                <div className="absolute inset-[27.35%_51.14%_27.23%_37.13%]" data-node-id="I1884:2649;1672:14337" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                </div>
                <div className="absolute inset-[25.86%_0.13%_25.86%_48.83%]" data-node-id="I1884:2649;1672:14338" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                </div>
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