
const itemlər = document.querySelectorAll('.növbə-item');
const aktivSayiEl = document.getElementById('aktivSayi');
const aktivPlateEl = document.getElementById('aktivPlate');
const vaxtEl = document.getElementById('vaxtSayac');
const realSaatEl = document.getElementById('realSaat');

let keçənSaniyə = 0;
let vaxtInterval = null;


function formatSaat(s) {
  const hh = String(Math.floor(s/3600)).padStart(2,'0');
  const mm = String(Math.floor((s%3600)/60)).padStart(2,'0');
  const ss = String(s%60).padStart(2,'0');
  return `${hh}:${mm}:${ss}`;
}


function yeniləRealSaat(){
  const indi = new Date();
  const hh = String(indi.getHours()).padStart(2,'0');
  const mm = String(indi.getMinutes()).padStart(2,'0');
  realSaatEl.textContent = `${hh}:${mm}`;
}
yeniləRealSaat();
setInterval(yeniləRealSaat, 1000);


function startVaxtSayaci(reset = true){
  if(reset) keçənSaniyə = 0;
  if(vaxtInterval) clearInterval(vaxtInterval);
  vaxtEl.textContent = formatSaat(keçənSaniyə);
  vaxtInterval = setInterval(()=>{
    keçənSaniyə++;
    vaxtEl.textContent = formatSaat(keçənSaniyə);
  }, 1000);
}

function aktivEt(el){
 
  itemlər.forEach(i => i.classList.remove('aktiv'));
 
  el.classList.add('aktiv');

  const plate = el.dataset.plate || '';
  const sayi = el.querySelector('.sayi').textContent || '000';

  aktivPlateEl.textContent = plate;
  aktivSayiEl.textContent = sayi.padStart(3,'0');


  startVaxtSayaci(true);
}

const ilk = document.querySelector('.növbə-item.aktiv') || itemlər[0];
if(ilk) aktivEt(ilk);


itemlər.forEach(el=>{
  el.addEventListener('click', ()=> aktivEt(el));
});
