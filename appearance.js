import {applyTheme,validLook} from './themes.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {state} from './core.js?v=kgrv-31-test-df9b2b75bf35ae95'

export function apply(){
 const s=state.settings,r=document.documentElement
 for(const k of ['glass','opacity','motion'])r.style.setProperty('--'+k,s[k])
 applyTheme(validLook(s.look)?s.look.current:null)
 r.style.fontSize=s.font+'px';r.dataset.quality=s.quality
}
