import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M,statSync as S}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output";
let f=R(I).filter(n=>S(I+"/"+n).isFile()).sort((a,b)=>+b.endsWith(".in")-+a.endsWith(".in")||(a<b?-1:1))[0];
let r=F(I+"/"+f,"utf8").replace(/\n$/,"").replace(/[a-z]/gi,c=>c[`to${c>"Z"?"Upp":"Low"}erCase`]())+"\n";
M(O,{recursive:true});
for(let n of["entry.txt","output.txt",f.replace(/\.in$/,"")+".out"])W(O+"/"+n,r);
process.stdout.write(r);
