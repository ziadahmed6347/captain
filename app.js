(async()=>{var t='';for(var i=0;i<5;i++){t+=await (await fetch('p'+i+'.txt')).text()}var e=document.createElement('script');e.textContent=t;document.body.appendChild(e)})()
