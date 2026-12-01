'use strict';
const labPrice=document.getElementById('lab-price');
const formatPrice=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
function updateLab(){
 const p=Number(labPrice.value),verdict=document.getElementById('lab-verdict');
 document.getElementById('lab-value').textContent=formatPrice(p);
 let title,copy,status;
 if(p<20000){status='reject';title='Подозрительно низкая цена';copy=`${formatPrice(p)} ниже границы безопасности 20 000 ₽. PRICE TARGET блокируется: suspicious_below_floor.`;}
 else if(p>=35000){status='skip';title=p===35000?'Равенство порогу не подходит':'Цена выше порога';copy=`${formatPrice(p)} не меньше 35 000 ₽. Для PRICE TARGET цена должна быть строго ниже закупочного порога.`;}
 else{status='pass';title='Ниже порога закупки';copy=`${formatPrice(p)} меньше 35 000 ₽ и не ниже границы безопасности. Ценовое условие PRICE TARGET выполнено.`;}
 verdict.dataset.status=status;document.getElementById('verdict-title').textContent=title;document.getElementById('verdict-copy').textContent=copy;
}
labPrice.addEventListener('input',updateLab);updateLab();
document.getElementById('copy-speech').addEventListener('click',async()=>{
 const text=[...document.querySelectorAll('#speech p')].map(p=>p.textContent).join('\n\n');
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText(text);status.textContent='Текст скопирован. Можно отправить его на телефон.';}
 catch{document.querySelector('.speech-details').open=true;status.textContent='Автоматическое копирование недоступно. Выделите текст ниже или скачайте .txt.';}
});
