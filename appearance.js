import {applyTheme,validLook} from './themes.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {state} from './core.js?v=kgrv-31-test-498cd21f9e9c0e5d'

export function apply(){
 const s=state.settings,r=document.documentElement
 for(const k of ['glass','opacity','motion'])r.style.setProperty('--'+k,s[k])
 applyTheme(validLook(s.look)?s.look.current:null)
 r.style.fontSize=s.font+'px';r.dataset.quality=s.quality
}
