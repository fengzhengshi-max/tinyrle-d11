f=require("fs"),i=f.readdirSync("/input")[0],s=f.readFileSync("/input/"+i,"utf8").split`
`
f.writeFileSync("/output/"+i.slice(0,-2)+"out",s.slice(1,1+ +s[0]).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join`
`)
