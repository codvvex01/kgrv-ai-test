import {toast} from '../core.js?v=kgrv-34-test-4b741bf620ece2dd'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
