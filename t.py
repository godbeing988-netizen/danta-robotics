import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        errs=[]
        for w,h,name in [(1440,900,"desktop"),(390,844,"phone")]:
            pg=await b.new_page(viewport={"width":w,"height":h})
            pg.on("console",lambda m: errs.append(f"{name}:{m.type}:{m.text[:120]}") if m.type=="error" else None)
            pg.on("pageerror",lambda e: errs.append(f"{name}:pageerror:{str(e)[:120]}"))
            await pg.goto("https://bhramasheel-robotics.pages.dev/", wait_until="load")
            await pg.wait_for_timeout(2200)
            cards=await pg.evaluate("document.querySelectorAll('#builds .card').length")
            wins=await pg.evaluate("document.querySelectorAll('#wins .card').length")
            notes=await pg.evaluate("document.querySelectorAll('#notes .note').length")
            h1=await pg.evaluate("document.querySelector('h1').innerText.replace('\\n',' ')")
            overflow=await pg.evaluate("document.documentElement.scrollWidth>window.innerWidth+2")
            fam=await pg.evaluate("getComputedStyle(document.querySelector('h1')).fontFamily")
            print(f"{name}: cards={cards} wins={wins} notes={notes} overflow={overflow}")
            print(f"  h1='{h1}' font={fam[:40]}")
            await pg.screenshot(path=f"shot_{name}.png", full_page=(name=='desktop'))
            if name=="phone": await pg.screenshot(path="shot_phone_top.png")
            await pg.close()
        # search page test
        pg=await b.new_page(viewport={"width":1280,"height":900})
        await pg.goto("https://bhramasheel-robotics.pages.dev/search", wait_until="load")
        await pg.wait_for_timeout(1200)
        n0=await pg.evaluate("document.querySelectorAll('#out .note').length")
        await pg.fill("#q","servo"); await pg.wait_for_timeout(500)
        n1=await pg.evaluate("document.querySelectorAll('#out .note').length")
        print(f"search: initial={n0} after 'servo'={n1}")
        await pg.screenshot(path="shot_search.png")
        await b.close()
        print("console errors:", errs[:6] if errs else "none")
asyncio.run(main())
