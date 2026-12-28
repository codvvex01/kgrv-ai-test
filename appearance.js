import {styled,freeThemes,freeChoice} from './entitlement.js?v=kgrv-32-test-654eb4bbc68cd3f7'
import {applyTheme,validLook,presets} from './themes.js?v=kgrv-32-test-654eb4bbc68cd3f7'
import {state} from './core.js?v=kgrv-32-test-654eb4bbc68cd3f7'

export function freePalette(){
 const look=state.settings.look
 return freeChoice()||freeThemes.find(k=>k===look?.selected&&JSON.stringify(presets[k])===JSON.stringify(look.current))||'Original'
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
