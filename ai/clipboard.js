import {toast} from '../core.js?v=kgrv-31-test-df9b2b75bf35ae95'
export async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Скопировано','success')}
 catch{toast('Нет доступа к буферу обмена. Выделите текст для копирования.')}
}
