import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";
import "@fontsource/inter/400.css";
import "./figma.css";
import "./style.css";
import { ThemeContext, Theme, SiteHeader, SiteFooter, BackLink, SHOW_PENDING_CASES } from "./shared";
import HomeLight from "./pages/Page2597";import HomeDark from "./pages/Page2624";
import ProjectsLight from "./pages/Page2089";import ProjectsDark from "./pages/Page2533";
import About from "./pages/Page1946";import CD from "./pages/Page2496";
import PMLight from "./pages/Page2154";import PMDark from "./pages/Page2184";
import Electrolux from "./pages/Page2213";import Chatuba from "./pages/Page2461";
const pages:Record<string,{light?:React.ComponentType;dark?:React.ComponentType;name:string}>={
 "/":{light:HomeLight,dark:HomeDark,name:"Home"},
 "/projects":{light:ProjectsLight,dark:ProjectsDark,name:"Projects"},
 "/about":{dark:About,name:"About Me"},
 "/projects/cd":{light:CD,name:"Chamber of Deputies"},
 "/projects/pague-menos":{light:PMLight,dark:PMDark,name:"Pague Menos"},
 "/projects/electrolux":{light:Electrolux,name:"Electrolux"},
 "/projects/chatuba":{dark:Chatuba,name:"Chatuba"},
 ...(SHOW_PENDING_CASES ? {"/projects/bar":{name:"Bar"}, "/projects/mis":{name:"Mis"}, "/projects/dg":{name:"DG"}} : {})
};
function App(){
 const [theme,setTheme]=useState<Theme>(()=>localStorage.getItem("portfolio-theme")==="dark"?"dark":"light");
 const path=location.pathname.replace(/\/$/,"")||"/",page=pages[path];
 const Component=page?.[theme]||page?.light||page?.dark;
 const derived=theme==="dark"&&!page?.dark?"derived-dark":theme==="light"&&!page?.light?"derived-light":"";
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("portfolio-theme",theme);document.title=(page?.name||"Page not found")+" · Gabriel Fernández";},[theme,page]);
 return <ThemeContext.Provider value={{theme,toggle:()=>setTheme(t=>t==="dark"?"light":"dark")}}><div className={derived+" app-shell"}>{Component?<Component/>:<div className="page-stack"><SiteHeader/><main id="main-content" className="pending"><BackLink/><h1>{page?.name||"Page not found"}</h1><p>{page?"This case study is not available yet.":"This page could not be found."}</p></main><SiteFooter/></div>}</div></ThemeContext.Provider>
}
createRoot(document.getElementById("root")!).render(<App/>);
