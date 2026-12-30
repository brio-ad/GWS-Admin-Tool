import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('../ACP - V3/dist');
const browser=await chromium.launch({channel:'chrome'});
try {
const page=await browser.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
await page.route('**/*',async route=>{
const url=new URL(route.request().url());
if(url.hostname!=='acp.test')return route.abort();
const file=path.join(root,decodeURIComponent(url.pathname).slice(1)||'index.html');
try{await route.fulfill({path:file})}catch{await route.abort()}
});
await page.goto('http://acp.test');
await page.getByText('Use local demo access').click();
await page.locator('[type=email]').fill('admin@brio.example');
await page.locator('[type=password]').fill('demo1234');
await page.locator('[type=submit]').click();
await page.waitForTimeout(300); await page.keyboard.press('Escape'); await page.getByText('Preview demo Workspace',{exact:true}).click();
await page.waitForTimeout(300); await page.keyboard.press('Escape'); for(const slug of ['directory','groups-and-spaces/rules','signatures','delegates','forwarding','vacation','domains','email-recall','shared-contacts','history','users']){
await page.evaluate(s=>location.hash='/'+s,slug);
await page.waitForTimeout(350);
console.log(slug,await page.locator('h1,h2').allTextContents());
await page.screenshot({path:'public/product/'+slug.split('/')[0]+'.jpg',type:'jpeg',quality:90});
}
}finally{await browser.close()}


