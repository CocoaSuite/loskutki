const keys=['loskutki-v1','patchpopWardrobe','patchpopRecords','patchpopDifficulty','patchpopBest','patchpopSave','businki-v1'];
const $=id=>document.getElementById(id);
const frame=$('frame');
const gameView=$('game');
const home=$('home');

for(const link of document.querySelectorAll('[data-game]')){
  link.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    gameView.dataset.activeGame=link.dataset.game;
    frame.title=link.querySelector('strong').textContent;
    frame.src=link.href;
    home.hidden=true;
    gameView.hidden=false;
  });
}
$('back').onclick=()=>{
  frame.removeAttribute('src');
  gameView.hidden=true;
  home.hidden=false;
  home.querySelector('[data-game="'+gameView.dataset.activeGame+'"]').focus();
};
$('export').onclick=()=>{try{const data={format:'loskutki-collection',version:1,games:{classic:{},boom:{},beads:{}}};for(const k of keys){const v=localStorage.getItem(k);if(v!==null)data.games[k==='loskutki-v1'?'classic':k==='businki-v1'?'beads':'boom'][k]=v}const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='loskutki-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}catch(e){alert('Не удалось сохранить данные: '+e.message)}};$('import').onclick=()=>$('file').click();$('file').onchange=async()=>{try{const f=$('file').files[0];if(!f)return;const data=JSON.parse(await f.text());if(data.format!=='loskutki-collection'||data.version!==1||!data.games||!data.games.classic||!data.games.boom)throw Error('Неверный формат');const entries=[];for(const k of keys){const group=data.games[k==='loskutki-v1'?'classic':k==='businki-v1'?'beads':'boom'];if(!group||!Object.prototype.hasOwnProperty.call(group,k))continue;const v=group[k];if(typeof v!=='string')throw Error('Неверные данные');if(k!=='patchpopDifficulty')JSON.parse(v);entries.push([k,v])}if(!entries.length)throw Error('Нет сохранений');if(!confirm('Заменить сохранения, содержащиеся в файле?'))return;for(const [k,v] of entries)localStorage.setItem(k,v);alert('Сохранения загружены!')}catch(e){alert('Ошибка импорта: '+e.message)}finally{$('file').value=''}};
