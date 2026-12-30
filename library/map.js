// Schematic surface projection. Multiple heads can share a region.
export function anatomy(x,lib){
 const role=keys=>keys.split(' ').map(k=>x.primary.includes(k)?1:x.secondary.includes(k)?2:lib.tech[x.family]?.[4]===lib.mus[k]?3:4)
 const area=(keys,path)=>{
  const ks=keys.split(' '),rank=Math.min(...role(keys)),key=ks[role(keys).indexOf(rank)]
  return '<path tabindex="0" role="button" aria-label="'+lib.mus[key]+'" data-zone-key="'+key+'" class="role'+rank+'" d="'+path+'"><title>'+lib.mus[key]+'</title></path>'
 }
 const shape=back=>{
  const half=area('neck','M50 25L56 22L57 31L50 37Z')+
   area('mid delts '+(back?'rear cuff':'front'),'M65 36Q79 35 81 53L67 49Z')+
   area(back?'tri longtri lattri medtri':'bi brach longbi shortbi','M68 50L80 54L84 77Q73 78 71 65Z')+
   area('flex extens pron sup radial fore deviate','M74 74L84 77Q90 83 92 103L86 105Z')+
   area('fingers fingext','M86 106L93 104L99 115L96 124L88 117Z')+
   area(back?'ham fem semit semim':'quad rect latquad medquad inter','M54 122L70 115Q76 131 68 156L59 158Z')+
   area('add','M50 119L56 123L59 152L53 136Z')+
   area(back?'calves soleus':'tib','M59 159L68 158Q74 170 66 197L60 197Z')+
   area('feet','M60 198H66L73 208Q68 212 59 208Z')+
   (back?area('traps lowertrap back','M50 35L57 29L68 36L64 57L50 73Z')+
    area('lats teres','M66 51L71 67L62 92L51 78L51 73Z')+
    area('lower ql core','M50 78L62 93L65 100L50 107Z')+
    area('glute glmed glmin abd','M50 107L65 100Q74 109 70 119Q59 127 50 120Z'):
    area('pecs upper stern minor','M50 37L65 35L69 53Q63 64 50 59Z')+
    area('abs trans core','M50 60L59 62L57 104L50 111Z')+
    area('obl serr','M59 62L69 55L63 88L66 100L57 105Z')+
    area('glmed glmin abd','M66 101L71 115L57 121L50 112Z'))
  return '<svg viewBox="0 0 100 213" aria-label="'+(back?'Вид сзади':'Вид спереди')+'"><ellipse cx="50" cy="14" rx="10" ry="13"/>'+half+'<g transform="translate(100) scale(-1 1)">'+half+'</g></svg>'
 }
 return '<div class="ex-map">'+shape(false)+shape(true)+'</div><small>Спереди и сзади · схема по областям. Нажмите на мышцу для поиска.</small>'
}
