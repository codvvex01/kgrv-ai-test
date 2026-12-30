import {modifyRecord,loadRecord} from './store.js?v=kgrv-34-test-85b3a63909773fac'
import {models} from './models.js?v=kgrv-34-test-85b3a63909773fac'

const codes=['format','truncated','missing','permission','unsupported','stale','conflict','transaction','storage','api','cancelled','pending','applied','undone','clarify','validation','incomplete','planning','running']
const known=new Set(Object.values(models).flat().map(x=>x[0]))
function redact({at,code,model,http,steps}){
 return {at:Number.isSafeInteger(at)?at:null,code:codes.includes(code)?code:'validation',
  model:known.has(model)?model:undefined,http:Number.isInteger(http)&&http>=400&&http<600?http:undefined,
  steps:Number.isInteger(steps)&&steps>=0&&steps<=10?steps:undefined}
}
export function diagnose(code,model,http,steps){
 const item=redact({at:Date.now(),code,model,http,steps})
 return modifyRecord('diagnostics',rows=>[item,...(rows||[])].slice(0,120)).catch(()=>{})
}
export async function report(){
 return {build:new URL(import.meta.url).searchParams.get('v'),events:(await loadRecord('diagnostics')||[]).map(redact)}
}
