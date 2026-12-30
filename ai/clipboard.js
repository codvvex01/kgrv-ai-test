import {toast} from '../core.js?v=kgrv-34-test-fd620341e62ba0a6'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
