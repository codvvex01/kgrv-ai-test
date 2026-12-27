async function digest(payload){
 const data=new TextEncoder().encode(JSON.stringify(payload))
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),v=>v.toString(16).padStart(2,'0')).join('')
}
export async function archive({payload,text}){
 if(text===undefined)return new Blob([JSON.stringify({payload,sha256:await digest(payload)})],{type:'application/json'})
 const value=JSON.parse(text,(key,v)=>{
  if(['__proto__','constructor','prototype'].includes(key))throw Error('Повреждённая копия')
  return v
 })
 if(!value?.payload||await digest(value.payload)!==value.sha256)throw Error('Проверка целостности не пройдена')
 return value.payload
}
if(typeof document==='undefined')self.onmessage=async e=>{
 try{self.postMessage({result:await archive(e.data)})}
 catch{self.postMessage({invalid:true})}
}
