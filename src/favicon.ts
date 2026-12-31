import {defineRouteMiddleware} from '@astrojs/starlight/route-data';
// Starlight's favicon option disallows WebP. Replace its default link once per page.
export const onRequest = defineRouteMiddleware(({locals})=>{
  for(const tag of locals.starlightRoute.head){
    if(tag.tag==='link' && String(tag.attrs.rel).split(' ').includes('icon')){
      tag.attrs.href='/typeerror-docs/favicon.webp';
      tag.attrs.type='image/webp';
    }
  }
});
