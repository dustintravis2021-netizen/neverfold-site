export const SITE="https://neverfold-site.vercel.app";
export function seo(path:string,title:string,description:string){
 const url=SITE+path;
 return {meta:[{title},{name:"description",content:description},{name:"robots",content:path==="/name"||path==="/login"||path==="/portal"?"noindex,nofollow":"index,follow,max-image-preview:large"},{property:"og:type",content:"website"},{property:"og:site_name",content:"UNREPRESENTED | Never Fold Media"},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:url",content:url},{property:"og:image",content:SITE+"/og.jpg"},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:title",content:title},{name:"twitter:description",content:description},{name:"twitter:image",content:SITE+"/og.jpg"}],
 links:[{rel:"canonical",href:url}]};
}
