import { createContext, useContext } from "react";
export type Theme = "light" | "dark";
// Enable only after all three original Figma case pages are implemented.
export const SHOW_PENDING_CASES = false;
export const ThemeContext = createContext<{theme:Theme;toggle:()=>void}>({theme:"light",toggle:()=>{}});
const asset=(file:string)=>"/assets/"+file;
export function SiteHeader(){
 const {theme,toggle}=useContext(ThemeContext);
 const path=location.pathname;
 const current=path.startsWith("/projects")?"/projects":path.startsWith("/about")?"/about":"/";
 return <header className="site-header">
  <a className="skip-link" href="#main-content">Skip to content</a>
  <a className="brand" href="/" aria-label="Gabriel Fernández — Home"><img src={asset(theme==="dark"?"adb38922557eaf59.svg":"256c3e6889a8aec5.svg")} alt="" width="40" height="62"/><span className="brand-divider"></span><span><strong>Gabriel</strong> Fernández</span></a>
  <nav aria-label="Main navigation">{[["/","Home"],["/projects","Projects"],["/about","About Me"]].map(([href,label])=><a key={href} href={href} aria-current={current===href?"page":undefined}>{label}</a>)}</nav>
  <div className="header-options"><ContactButtons/><button className="icon-button theme-button" onClick={toggle} aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"}><img src={asset(theme==="dark"?"490236fe7c4ed58a.png":"f21c22f7c7a9a6ac.svg")} alt="" width="24" height="24"/><span className="theme-label" aria-hidden="true"><span className="theme-label-default">{theme==="dark"?"Dark Mode":"Light Mode"}</span><span className="theme-label-hover">Switch Mode</span></span></button></div>
 </header>
}
const contacts = [
 { label: "Go to LinkedIn", icon: "a9dc5a9871e8a09a.png", href: "https://www.linkedin.com/in/gabrielfernandezux/" },
 { label: "Send e-mail", icon: "f1419f465f5d0573.png", href: "mailto:gfmesquita.91@gmail.com" },
];
function ContactButtons(){
 return <>{contacts.map(({label, icon, href})=>{
  const content = <><img alt="" src={asset(icon)} width="24" height="24"/><span className="contact-label" aria-hidden="true">{label}</span></>;
  return href ? <a key={label} href={href} className="icon-button contact-button" aria-label={label} target={href.startsWith("https:")?"_blank":undefined} rel="noopener noreferrer">{content}</a>
   : <button key={label} type="button" className="icon-button contact-button" aria-label={label+" (link pending)"} aria-disabled="true">{content}</button>;
 })}</>;
}
export function SiteFooter(){return <footer className="site-footer"><h2>Let's work together</h2><p>If you have a project or a job opportunity in mind, I would like to hear from you.</p><p>You can find me on Linkedin or e-mail me:</p><div className="footer-options"><ContactButtons/></div></footer>}
export function BackLink(){return <a className="back-link" href="/projects"><span className="back-icon" aria-hidden="true"/>Back to all projects</a>}
