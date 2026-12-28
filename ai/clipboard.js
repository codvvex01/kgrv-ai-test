import {toast} from '../core.js?v=kgrv-32-test-654eb4bbc68cd3f7'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
