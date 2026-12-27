import {toast} from '../core.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
