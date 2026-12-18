"""Run against Vite dev or a deployment via BASE_URL. Uses Playwright + Chromium."""
import os, json, pathlib
from playwright.sync_api import sync_playwright, expect
base=os.getenv("BASE_URL","http://127.0.0.1:4173")
shot=pathlib.Path(os.getenv("SCREENSHOTS","/tmp/paths-qa"));shot.mkdir(exist_ok=True,parents=True)
checks=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=["--no-sandbox"])
 page=browser.new_page(viewport={"width":1440,"height":900})
 page.set_default_timeout(6000)
 errors=[];bad=[]
 page.on("pageerror", lambda e:errors.append(str(e)))
 page.on("response",lambda r: bad.append((r.status,r.url)) if r.status>=400 and base in r.url else None)
 def go(route):
  page.goto(base+route);expect(page.locator("main h1")).to_be_visible()
 def check(name):checks.append(name);print("PASS",name,flush=True)
 go("/")
 page.screenshot(path=str(shot/"home.png"))
 page.get_by_role("button",name="The Eye",exact=True).click()
 expect(page.locator("h1")).to_have_text("Freedom")
 page.get_by_role("button",name="The Walls",exact=True).click()
 expect(page.locator("h1")).to_have_text("Attack on Titan",ignore_case=True)
 check("scroll forward and reverse")
 page.get_by_role("button",name="The Paths",exact=True).click()
 expect(page.locator("h1")).to_have_text("The Paths")
 page.wait_for_timeout(500);page.screenshot(path=str(shot/"paths.png"))
 go("/titans/scale")
 expect(page.locator(".titan-slot[data-i]")).to_have_count(9)
 ratio=page.locator(".titan-slot[data-height='60'] svg").evaluate("(el)=>el.getBoundingClientRect().height")/page.locator(".titan-slot[data-height='15'] svg").first.evaluate("(el)=>el.getBoundingClientRect().height")
 assert abs(ratio-4)<.02,ratio
 check("nine Titans with actual 60:15 height ratio")
 page.locator(".titan-slot[data-height='60']").hover()
 assert page.locator(".titan-slot[data-height='60']").evaluate("(el)=>el.style.getPropertyValue('--ry')")!=''
 page.mouse.move(10,110)
 page.screenshot(path=str(shot/"scale.png"),full_page=True)
 page.get_by_role("button",name="Inspect Attack Titan 15 metres").click()
 expect(page.locator(".focus-panel h2")).to_have_text("Attack Titan")
 page.wait_for_timeout(800);page.screenshot(path=str(shot/"focus.png"))
 page.keyboard.press("Escape");expect(page.locator(".focus-panel")).to_be_hidden()
 check("hover tilt, selected dossier, keyboard close")
 page.locator("#openSearch").click();page.locator("#searchQ").fill("Mikasa")
 page.locator(".search-results a").filter(has_text="Mikasa Ackerman").click()
 expect(page.locator("h1")).to_have_text("Mikasa Ackerman")
 page.locator(".bookmark").click()
 go("/bookmarks");expect(page.locator("a[href='/characters/mikasa-ackerman']").first).to_be_visible()
 check("search and persistent bookmark")
 page.locator("#spoilers").select_option("1");go("/characters/eren-yeager")
 expect(page.locator(".details")).not_to_contain_text("Rumbling")
 go("/titans/scale");expect(page.locator(".titan-slot[data-i]")).to_have_count(4)
 page.locator("#spoilers").select_option("4");check("season protection and persistence")
 go("/world");page.locator(".loc-link").filter(has_text="Shiganshina").click();expect(page.locator("#mapinfo h2")).to_have_text("Shiganshina")
 page.locator("#mr").click();page.screenshot(path=str(shot/"map.png"),full_page=True)
 check("map camera and marker selection")
 go("/timeline");page.locator("#era").select_option("Beyond the walls");expect(page.locator(".event")).to_have_count(4)
 page.locator(".event summary").first.click();expect(page.locator(".event").first).to_have_attribute("open","")
 check("era filtering and event disclosure")
 go("/anime");page.locator("#mq").fill("Trost");check_count=page.locator(".media-row").count();assert check_count>0
 page.locator(".media-row input").first.check();page.reload();assert page.locator(".media-row input:checked").count()==1
 check("watch tracker persistence")
 go("/manga");assert page.locator(".media-row").count()==139
 go("/relationships");page.locator("#graphmode").select_option("inheritance");page.locator("#node").select_option("Attack Titan");expect(page.locator(".graph-node")).to_have_count(3)
 go("/compare?mode=titans");page.locator("#ca").select_option("Colossal Titan");expect(page.locator(".compare-grid").first).to_contain_text("60m")
 go("/quiz");page.locator(".answer").nth(1).click();expect(page.locator("#feedback")).to_contain_text("Correct");page.locator("#next").click()
 check("manga, inheritance, comparison and quiz")
 for path in ["/archive","/characters","/titans","/lore","/lore/paths","/factions","/bookmarks","/about"]:
  go(path)
 check("all archive routes render")
 mobile=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
 mobile.on("pageerror",lambda e:errors.append(str(e)))
 for path in ["/","/archive","/titans/scale","/world","/characters","/characters/levi-ackerman","/relationships","/anime","/compare","/quiz"]:
  mobile.goto(base+path);expect(mobile.locator("h1")).to_be_visible()
  sizes=mobile.evaluate("({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth})")
  assert sizes["s"]<=sizes["w"]+2,(path,sizes)
  if path in ["/","/titans/scale"]:mobile.screenshot(path=str(shot/("mobile-home.png" if path=="/" else "mobile-scale.png")),full_page=path!="/")
 assert mobile.locator("h1").is_visible()
 mobile.goto(base+"/");assert mobile.locator(".track").evaluate("(el)=>el.offsetHeight") <= 850
 check("390px touch layout and reduced motion")
 assert not errors,errors
 assert not bad,bad
 check("no runtime errors or missing local resources")
 browser.close()
print(json.dumps({"passed":checks,"screenshots":str(shot)},indent=2))
