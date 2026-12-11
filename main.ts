p="/input/",f=require("fs"),[i]=f.readdirSync(p),s=(f.readFileSync(p+i)+"").split`
`
f.writeFileSync("/output/"+i.slice(0,-2)+"out",s.splice(1,s[0]).map(l=>l.replace(/(.)\1*/g,m=>m.length+m[0])).join`
`)