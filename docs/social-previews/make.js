const fs=require('fs');const path=require('path');const D=process.argv[2];
const cards=[
 {id:'ai-news-desk',kicker:'Free Claude skills',title:'AI News Desk',sub:'Find today\'s AI stories with real traction numbers. Get ready-to-post social posts.',chips:['scout-news','write-post','daily-posts']},
 {id:'awesome-claude-video-editing',kicker:'Awesome list',title:'Awesome Claude Video Editing',sub:'Open-source tools that let Claude Code and other agents edit video you already shot.',chips:['Cut','Captions','Shorts','B-roll','Dubbing','MCP editors']},
 {id:'awesome-voice-md',kicker:'Awesome list',title:'Awesome VOICE.md',sub:'Ready-made VOICE.md files that tell Claude Code, Codex and other agents how to write. 50 voices.',chips:['Sales email','LinkedIn','Landing page','Changelog','Help docs']},
 {id:'1-product-a-day',kicker:'Build in public',title:'1 Product a Day',sub:'One new AI product every day, launched on product.aifire.co and sent in the AI Fire newsletter.',chips:['Pick','Build','Launch','Send','Measure']},
];
for(const c of cards){
fs.writeFileSync(path.join(D,c.id+'.html'),`<!doctype html><html><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;500&display=swap');
*{margin:0;box-sizing:border-box}html,body{width:1280px;height:640px;overflow:hidden}
body{background:#FFFAF6;font-family:Inter,sans-serif;color:#0F0A0C;position:relative}
.bar{position:absolute;left:0;top:0;bottom:0;width:18px;background:linear-gradient(180deg,#F8AE52,#EA2580 55%,#CC1D52)}
.glow{position:absolute;right:-160px;top:-160px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(248,174,82,.35),rgba(234,37,128,.12) 55%,transparent 70%)}
.wrap{position:absolute;left:96px;right:96px;top:84px}
.logo{display:flex;align-items:center;gap:14px;font-family:Poppins;font-weight:700;font-size:28px}
.logo img{width:52px;height:52px}
.k{margin-top:56px;display:inline-block;font-weight:600;font-size:22px;color:#CC1D52;letter-spacing:.06em;text-transform:uppercase}
h1{font-family:Poppins;font-weight:700;font-size:${c.title.length>20?68:84}px;line-height:1.05;margin-top:14px;letter-spacing:-.01em}
p{font-size:30px;line-height:1.4;margin-top:22px;color:#3a2f33;max-width:980px}
.chips{position:absolute;left:96px;bottom:70px;display:flex;gap:12px;flex-wrap:wrap}
.chips span{border:2px solid #0F0A0C;border-radius:999px;padding:8px 20px;font-weight:500;font-size:22px;background:#fff}
.url{position:absolute;right:96px;bottom:78px;font-weight:600;font-size:22px;color:#EA2580}
</style></head><body><div class="bar"></div><div class="glow"></div>
<div class="wrap"><div class="logo"><img src="icon-192.png">AI Fire</div>
<div class="k">${c.kicker}</div><h1>${c.title}</h1><p>${c.sub}</p></div>
<div class="chips">${c.chips.map(x=>`<span>${x}</span>`).join('')}</div>
<div class="url">github.com/aifiredotco</div></body></html>`);}
