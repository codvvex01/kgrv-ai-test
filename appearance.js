import {applyTheme,validLook} from './themes.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
import {state} from './core.js?v=kgrv-30-test-4-0d0806a002ef1b4e'

export function apply(){
 const s=state.settings,r=document.documentElement
 for(const k of ['glass','opacity','motion'])r.style.setProperty('--'+k,s[k])
 applyTheme(validLook(s.look)?s.look.current:null)
 r.style.fontSize=s.font+'px';r.dataset.quality=s.quality
}
