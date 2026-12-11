f=require('fs'),i=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+i.replace(/in/,'out'),f.readFileSync('/input/'+i,'utf8').replace(/\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))