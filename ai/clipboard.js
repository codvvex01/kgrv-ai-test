import {toast} from '../core.js?v=kgrv-31-test-180de6fdcaf2c8eb'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
