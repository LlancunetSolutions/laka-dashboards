window.__qaErrors=[];window.addEventListener('error',e=>window.__qaErrors.push(e.message));window.addEventListener('unhandledrejection',e=>window.__qaErrors.push(String(e.reason)));
window.addEventListener('load',async()=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms)),assert=(v,s)=>{if(!v)throw Error(s)};
 try{
  const results=[];
  for(const id of ['sector','mikrotik','olt','radio']){
   document.querySelector('[data-widget="'+id+'"]').click();await sleep(400);
   const wrap=document.querySelector('#w-'+id);assert(!wrap.hidden,'visible '+id);
   const target=wrap.querySelector('.laka-device[data-hostid]');if(target)target.click();await sleep(500);
   const root=wrap.querySelector('.laka-pane.active .laka-sw')||wrap.querySelector('.laka-sw');
   if(id!=='radio'){
    assert(root,'root '+id);assert(getComputedStyle(root).display!=='none','display '+id);
    const button=root.querySelector('[data-action="tab"][data-value="summary"]');if(button)button.click();await sleep(300);
    assert(root.querySelector('.laka-tab-panel[data-tab="summary"]').getBoundingClientRect().height>100,'summary height '+id);
    if(id==='sector'){
     assert(root.classList.contains('laka-sectorial'),'sector summary');
     for(const pane of wrap.querySelectorAll('.laka-pane')){
      const device=JSON.parse(pane.querySelector('.laka-device-data').dataset.json);
      wrap.querySelector('.laka-device[data-hostid="'+device.hostid+'"]').click();
      await sleep(200);
      const clients=device.ports.flatMap(p=>p.subscribers||[]);
      assert(clients.length>0,'sector clients missing');
      assert(clients.every(c=>c.status==='online'&&c.signal<0&&c.snr>0&&c.ccq!==null&&c.tx_rate>0&&c.rx_rate>0),'sector readings missing or stale');
      const summary=pane.querySelector('[data-tab="summary"]');
      assert(!summary.textContent.includes('Sin datos'),'sector summary contains missing readings');
     }
     target.click();await sleep(200);
     for(const b of root.querySelectorAll('[data-action="sector-clients"]')){b.click();await sleep(30);assert(root.dataset.activeTab==='subscribers','sector filter');}
     root.querySelector('[data-action="tab"][data-value="summary"]').click();
    }
    if(id==='mikrotik')for(const name of ['optics','fcs','bgp']){const b=root.querySelector('[data-action="tab"][data-value="'+name+'"]');assert(b,'tab '+name);b.click();await sleep(50);assert(root.querySelector('[data-tab="'+name+'"]').getBoundingClientRect().height>20,'tab visible '+name);}
    if(id==='olt'){assert(root.classList.contains('laka-olt'),'OLT summary');const b=root.querySelector('[data-action="olt-onus"]');assert(b,'OLT filter');b.click();await sleep(50);assert(root.dataset.activeTab==='subscribers','OLT clients');}
   }else{assert(wrap.querySelector('.lr-links')||wrap.querySelector('.laka-radio-view'),'radio view');}
   results.push(id);
  }
  assert(!window.__qaErrors.length,window.__qaErrors.join(' | '));
  document.querySelector('[data-widget="sector"]').click();await sleep(300);const root=document.querySelector('#w-sector .laka-pane.active .laka-sw');root?.querySelector('[data-action="tab"][data-value="summary"]')?.click();
  document.body.dataset.qa='PASS';document.body.dataset.views=results.join(',');
 }catch(e){document.body.dataset.qa='FAIL';document.body.dataset.error=e.stack+' ERRORS '+window.__qaErrors.join(' | ')}
});
