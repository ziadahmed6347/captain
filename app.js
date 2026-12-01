(async()=>{var t='';for(var i=0;i<6;i++){t+=(await (await fetch('p'+i+'.txt?v=2')).text()).replace(/\n$/,'')}var e=document.createElement('script');e.textContent=t;document.body.appendChild(e)})()
