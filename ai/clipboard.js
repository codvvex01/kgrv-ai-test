import {toast} from '../core.js?v=kgrv-31-test-498cd21f9e9c0e5d'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
