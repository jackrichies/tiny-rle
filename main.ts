f=require('fs'),i=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+i,'utf8')
f.writeFileSync('/output/'+i.replace('in','out'),s.replace(/\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))