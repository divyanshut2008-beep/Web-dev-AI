(() => {
  'use strict';
  const colors = ['#6658e8','#f0a35b','#42b8a0','#4f91d9','#b28adf','#e5a1b4','#8d9baf','#d0a54e'];
  const initial = [
    {id:1,name:'Stage & Production',amount:100000},{id:2,name:'Food & Refreshments',amount:70000},
    {id:3,name:'Marketing & Publicity',amount:50000},{id:4,name:'Artist & Guest Management',amount:80000},
    {id:5,name:'Decor & Logistics',amount:30000},{id:6,name:'Contingency',amount:20000}
  ];
  let categories = initial.map(x => ({...x}));
  let toastTimer;
  const $ = id => document.getElementById(id);
  const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const total = () => Math.max(0, Number($('totalBudget').value) || 0);
  const allocated = () => categories.reduce((s,c) => s + c.amount, 0);
  const notify = message => { const el=$('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2400); };
  function render(){
    const budget=total(), used=allocated(), remaining=budget-used, pct=budget ? used/budget*100 : 0;
    $('totalStat').textContent=money(budget); $('allocatedStat').textContent=money(used); $('remainingStat').textContent=money(remaining);
    $('remainingStat').className=remaining<0?'':'positive'; $('departmentStat').textContent=categories.length;
    $('allocatedPercent').textContent=`${pct.toFixed(1)}% of total`; $('budgetProgress').style.width=`${Math.min(100,Math.max(0,pct))}%`;
    $('budgetProgress').style.background=remaining<0?'#e05b68':'linear-gradient(90deg,#6658e8,#a29aff)';
    $('progressText').textContent=`${pct.toFixed(1)}% used`; $('allocationSummary').textContent=`${categories.length} categories · ${money(used)} allocated`;
    $('donutPercent').textContent=`${Math.round(pct)}%`;
    const slices=categories.map(c=>({name:c.name,value:used?c.amount/used*100:0,color:colors[(c.id-1)%colors.length]}));
    let cursor=0; const stops=slices.map(s=>{const start=cursor;cursor+=s.value;return `${s.color} ${start}% ${cursor}%`;});
    $('donut').style.background=stops.length?`conic-gradient(${stops.join(',')})`:'#edf0f5';
    $('categoryList').innerHTML=categories.map(c=>{const color=colors[(c.id-1)%colors.length], share=budget?c.amount/budget*100:0;return `<div class="category-row"><div class="category-top"><div class="category-name"><i class="category-dot" style="background:${color}"></i>${escapeHtml(c.name)}</div><div class="category-controls"><input class="amount-input" type="number" min="0" step="500" value="${c.amount}" data-amount="${c.id}" aria-label="${escapeHtml(c.name)} allocation"><span class="share">${share.toFixed(0)}%</span><button class="remove-btn" type="button" data-remove="${c.id}" aria-label="Remove ${escapeHtml(c.name)}">×</button></div></div><div class="mini-track"><div class="mini-fill" style="width:${Math.min(100,share)}%;background:${color}"></div></div></div>`;}).join('');
    $('legend').innerHTML=slices.map(s=>`<div class="legend-item"><i style="background:${s.color}"></i><span>${escapeHtml(s.name)}</span></div>`).join('');
    const issues=[]; if(remaining<0) issues.push(`You are over budget by ${money(Math.abs(remaining))}. Reduce allocations before confirming.`); else if(budget && remaining>0) issues.push(`${money(remaining)} is still unassigned. Keep some as a safety buffer.`);
    const big=categories.filter(c=>budget && c.amount/budget>.35); big.forEach(c=>issues.push(`${c.name} uses ${(c.amount/budget*100).toFixed(0)}% of the full budget. Check if this split is intentional.`));
    if(!categories.length) issues.push('Add departments and assign their expected costs to start planning.');
    if(!issues.length) issues.push('Your allocations match the budget. Review vendor quotes and keep receipts for every expense.');
    $('insightText').textContent=remaining<0?'Your current plan exceeds the available funds. Here is what to fix:':'Here are a few practical checks for your current plan.';
    $('insightList').innerHTML=issues.slice(0,4).map(x=>`<li>${escapeHtml(x)}</li>`).join('');
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
  $('categoryList').addEventListener('change',e=>{const id=Number(e.target.dataset.amount);if(!id)return;const c=categories.find(x=>x.id===id);if(c){c.amount=Math.max(0,Number(e.target.value)||0);render();}});
  $('categoryList').addEventListener('click',e=>{const id=Number(e.target.dataset.remove);if(!id)return;categories=categories.filter(c=>c.id!==id);render();notify('Category removed');});
  $('totalBudget').addEventListener('input',render);
  const dialog=$('categoryDialog'); $('addBtn').addEventListener('click',()=>dialog.showModal());
  function closeDialog(){dialog.close();$('categoryForm').reset();}
  $('closeDialog').addEventListener('click',closeDialog); $('cancelDialog').addEventListener('click',closeDialog);
  $('categoryForm').addEventListener('submit',e=>{e.preventDefault();const name=$('newName').value.trim(),amount=Math.max(0,Number($('newAmount').value)||0);if(!name)return;if(categories.some(c=>c.name.toLowerCase()===name.toLowerCase())){notify('That category already exists');return;}categories.push({id:Math.max(0,...categories.map(c=>c.id))+1,name,amount});closeDialog();render();notify('Category added');});
  $('reviewBtn').addEventListener('click',()=>{render();notify('Budget review updated');$('insightCard')?.scrollIntoView({behavior:'smooth'});});
  $('resetBtn').addEventListener('click',()=>{categories=initial.map(c=>({...c}));$('totalBudget').value=500000;render();notify('Demo budget restored');});
  $('exportBtn').addEventListener('click',()=>{const rows=[['Category','Allocated amount (INR)','Share of total (%)'],...categories.map(c=>[c.name,c.amount,total()?((c.amount/total())*100).toFixed(2):'0.00']),['TOTAL ALLOCATED',allocated(),total()?((allocated()/total())*100).toFixed(2):'0.00'],['TOTAL BUDGET',total(),'100.00'],['REMAINING',total()-allocated(),'']];const csv=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='college-fest-budget.csv';a.click();URL.revokeObjectURL(url);notify('CSV report downloaded');});
  render();
})();
