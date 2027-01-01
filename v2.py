import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        errs=[]
        pg=await b.new_page(viewport={"width":1440,"height":900})
        pg.on("console",lambda m: errs.append(f"{m.type}:{m.text[:100]}") if m.type=="error" else None)
        pg.on("pageerror",lambda e: errs.append("pageerror:"+str(e)[:100]))
        await pg.goto("https://bhramasheel-robotics.pages.dev/", wait_until="load")
        await pg.wait_for_timeout(3000)
        st=await pg.evaluate("""()=>{
          const c=document.querySelector('canvas');
          const ctx=c?c.getContext('2d'):null;
          const d=ctx?ctx.getImageData(0,0,c.width,c.height).data:null;
          let sum=0; if(d){for(let i=0;i<d.length;i+=4000){sum+=d[i]+d[i+1]+d[i+2];}}
          return {canvas:!!c, w:c?c.width:0, painted:sum>0, title:document.title,
                  bodyFont:getComputedStyle(document.body).fontFamily.slice(0,40),
                  bodyColor:getComputedStyle(document.body).color,
                  goldLeft:(document.documentElement.outerHTML.match(/#ebb877|#ffb144/g)||[]).length};
        }""")
        print(st)
        await pg.screenshot(path="v2_home.png")
        for page in ["projects.html","about.html"]:
            await pg.goto("https://bhramasheel-robotics.pages.dev/"+page, wait_until="load")
            await pg.wait_for_timeout(1500)
            n=await pg.evaluate("document.querySelectorAll('.card').length")
            print(page,"cards:",n)
        await b.close()
        print("errors:", errs[:5] if errs else "none")
asyncio.run(main())
