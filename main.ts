f=require('fs'),n=f.readdirSync('/input')[0],t=f.readFileSync('/input/'+n,'utf8').split(/\d+\n/)[1].replace(/(.)\1*/g,x=>x.length+x[0]),
f.writeFileSync('/output/'+n.replace('.in','.out'),t)