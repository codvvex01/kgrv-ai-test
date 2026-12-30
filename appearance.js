import {styled,freeThemes,freeChoice} from './entitlement.js?v=kgrv-34-test-85b3a63909773fac'
import {applyTheme,validLook,presets} from './themes.js?v=kgrv-34-test-85b3a63909773fac'
import {state} from './core.js?v=kgrv-34-test-85b3a63909773fac'

export function freePalette(){
 const look=state.settings.look
 return freeChoice()||freeThemes.find(k=>k===look?.selected&&JSON.stringify(presets[k])===JSON.stringify(look.current))||freeThemes[0]
}
export function apply(){
 const s=state.settings,r=document.documentElement
 for(const k of ['glass','opacity','motion'])r.style.setProperty('--'+k,s[k])
 if(!styled()){
  r.style.setProperty('--glass',.9);r.style.setProperty('--opacity',.6)
  applyTheme(presets[freePalette()])
 }else applyTheme(validLook(s.look)?s.look.current:null)
 r.style.fontSize=s.font+'px';r.dataset.quality=s.quality
}
