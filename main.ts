f=require('fs'),p='/input/',[i]=f.readdirSync(p),k=r=>r.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync('/output/'+i.slice(0,-2)+'out',(''+f.readFileSync(p+i)).slice(0,-1).split`\n`.sort((a,b)=>(a=k(a),b=k(b),a>b)-(a<b)).join`\n`+'\n')
