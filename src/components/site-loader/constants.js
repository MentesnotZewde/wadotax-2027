// Shared by SiteLoader and useLoaderDone.
export const LOADER_DONE_EVENT = "wadotax:loaded";

// Session flag: the intro plays on the first page opened in a tab and on
// every refresh (owner request 2026-12-12); other page loads in the tab skip it.
export const INTRO_SEEN_KEY = "wadotax:intro-seen";
export const INTRO_SEEN_ATTR = "data-intro-seen";

// Runs in <head> before first paint: marks <html> when the intro has already
// played in this tab and this load is not a refresh, so CSS hides the loader
// without a flash. A refresh is a "reload" navigation, or (for browsers and
// embedded views that report a refresh as a plain navigation) a load of the
// same address the tab was showing when it was left.
export const INTRO_SCRIPT = `try{var k="${INTRO_SEEN_KEY}",s=sessionStorage,u=location.href,l=s.getItem(k+":left"),p=window.performance,n=p&&p.getEntriesByType&&p.getEntriesByType("navigation")[0],t=n?n.type:p&&p.navigation&&p.navigation.type===1?"reload":"",r=t==="reload"||(t!=="back_forward"&&l===u);s.removeItem(k+":left");addEventListener("pagehide",function(){try{s.setItem(k+":left",location.href)}catch(e){}});if(s.getItem(k)&&!r){document.documentElement.setAttribute("${INTRO_SEEN_ATTR}","")}else{s.setItem(k,"1")}}catch(e){}`;
