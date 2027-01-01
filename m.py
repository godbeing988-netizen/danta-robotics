import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900})
        await pg.goto("https://bhramasheel-robotics.pages.dev/", wait_until="load")
        await pg.wait_for_timeout(1500)
        m=await pg.evaluate("""()=>{
          const secs=[...document.querySelectorAll('section')];
          const gaps=secs.map((s,i)=>{ if(!i) return null; const a=secs[i-1].getBoundingClientRect(), c=s.getBoundingClientRect(); return Math.round(c.top-a.bottom);}).filter(x=>x!==null);
          const astra=document.querySelector('.astra').getBoundingClientRect();
          const svg=document.querySelector('.astra svg').getBoundingClientRect();
          return {sections:secs.length, gaps, heroH:Math.round(document.querySelector('.hero').getBoundingClientRect().height),
                  astra:[Math.round(astra.width),Math.round(astra.height)], svg:[Math.round(svg.width),Math.round(svg.height)],
                  docH:document.documentElement.scrollHeight};
        }""")
        print(m)
        await b.close()
asyncio.run(main())
