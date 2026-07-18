$gwx102_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_10 || [];
function gz$gwx102_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCancel'])
Z([[6],[[7],[3,'SlideControlType']],[3,'CANCEL_MASK']])
Z([1,false])
Z(z[2])
Z([[7],[3,'show']])
Z([[7],[3,'slideStatus']])
Z([3,'slide-container'])
Z([3,'slideContent'])
Z([3,'slide-top'])
Z([3,'tip-text'])
Z([[7],[3,'title']])
Z([3,'debounce'])
Z([3,'close-btn'])
Z([[6],[[7],[3,'SlideControlType']],[3,'CANCEL_CLOSE']])
Z([3,'onCancel-1000'])
Z([3,'//p0.meituan.net/paotui/kg0jpjrrxe.png'])
Z([3,'slide-scroll-view'])
Z([1,true])
Z(z[17])
Z([3,'idx'])
Z([3,'option'])
Z([[7],[3,'list']])
Z([3,'poiId'])
Z([3,'onSelect'])
Z([3,'select-option-wrapper'])
Z([[7],[3,'idx']])
Z([3,'select-option'])
Z([3,'select-option-text'])
Z([a,[[6],[[7],[3,'option']],[3,'name']]])
Z([a,[3,'select-option-icon '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'option']],[3,'poiId']],[[6],[[7],[3,'innnerSelectedRecommendAddress']],[3,'poiId']]],[1,'visible'],[1,'']]])
Z([3,'//p0.meituan.net/paotui/l4i0osk82fn.png'])
Z([3,'slide-bottom'])
Z(z[11])
Z([3,'control-btn left'])
Z([[6],[[7],[3,'SlideControlType']],[3,'CANCEL_BUTTON']])
Z(z[14])
Z([a,[[7],[3,'controlBtnLeftText']]])
Z(z[11])
Z([3,'control-btn right'])
Z([[6],[[7],[3,'SlideControlType']],[3,'CONFRIM']])
Z([3,'onConfirm-1000'])
Z([a,[[7],[3,'controlBtnRightText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_10=true;
var x=['./paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_10_1()
var aFN=_mz(z,'foot-slide',['bind:click-bg',0,'data-from',1,'hasSubmit',1,'needControls',2,'show',3,'slideStatus',4],[],e,s,gg)
var tGN=_mz(z,'view',['class',6,'slot',1],[],e,s,gg)
var eHN=_n('view')
_rz(z,eHN,'class',8,e,s,gg)
var bIN=_mz(z,'rich-text',['class',9,'nodes',1],[],e,s,gg)
_(eHN,bIN)
var oJN=_mz(z,'image',['bind:tap',11,'class',1,'data-from',2,'data-tap-method',3,'src',4],[],e,s,gg)
_(eHN,oJN)
_(tGN,eHN)
var xKN=_mz(z,'scroll-view',['class',16,'enableFlex',1,'scrollY',2],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_mz(z,'view',['bind:tap',23,'class',1,'data-index',2],[],hON,cNN,gg)
var lSN=_n('view')
_rz(z,lSN,'class',26,hON,cNN,gg)
var aTN=_n('text')
_rz(z,aTN,'class',27,hON,cNN,gg)
var tUN=_oz(z,28,hON,cNN,gg)
_(aTN,tUN)
_(lSN,aTN)
var eVN=_mz(z,'image',['class',29,'src',1],[],hON,cNN,gg)
_(lSN,eVN)
_(oRN,lSN)
_(oPN,oRN)
return oPN
}
oLN.wxXCkey=4
_2z(z,21,fMN,e,s,gg,oLN,'option','idx','poiId')
_(tGN,xKN)
var bWN=_n('view')
_rz(z,bWN,'class',31,e,s,gg)
var oXN=_mz(z,'view',['bind:tap',32,'class',1,'data-from',2,'data-tap-method',3],[],e,s,gg)
var xYN=_oz(z,36,e,s,gg)
_(oXN,xYN)
_(bWN,oXN)
var oZN=_mz(z,'view',['bind:tap',37,'class',1,'data-from',2,'data-tap-method',3],[],e,s,gg)
var f1N=_oz(z,41,e,s,gg)
_(oZN,f1N)
_(bWN,oZN)
_(tGN,bWN)
_(aFN,tGN)
_(r,aFN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxml'] = [$gwx102_XC_10, './paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxml'];else __wxAppCode__['paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxml'] = $gwx102_XC_10( './paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"slide-container{padding:0 ",[0,30]," env(safe-area-inset-bottom)}\n.",[1],"slide-top{display:flex;padding:",[0,48]," 0 ",[0,30],"}\n.",[1],"tip-text{color:#333;flex:1;font-family:PingFangSC-Medium;font-size:",[0,32],";line-height:",[0,45],";margin-right:",[0,24],"}\n.",[1],"tip-text-stress{color:#ff6f00}\n.",[1],"close-btn{height:",[0,40],";width:",[0,40],"}\n.",[1],"slide-scroll-view{background:#f7f7f7;border-radius:",[0,12],";max-height:",[0,642],"}\n.",[1],"select-option-wrapper{padding:0 ",[0,24],"}\n.",[1],"select-option{align-items:center;display:flex;padding:",[0,30]," 0}\n.",[1],"select-option-wrapper::after{background-color:#e0e0e0;content:\x22\x22;display:block;height:",[0,1],"}\n.",[1],"select-option-wrapper:last-child::after{display:none}\n.",[1],"select-option-text{color:#333;flex:1;font-size:",[0,28],";font-weight:400;margin-right:",[0,24],"}\n.",[1],"select-option-text.",[1],"ellipsis{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"select-option-icon{height:",[0,36],";visibility:hidden;width:",[0,36],"}\n.",[1],"select-option-icon.",[1],"visible{visibility:visible}\n.",[1],"slide-bottom{display:flex;padding:",[0,30]," 0}\n.",[1],"control-btn{border-radius:",[0,12],";flex:1;font-size:",[0,32],";padding:",[0,18]," 0 ",[0,17],";text-align:center}\n.",[1],"control-btn.",[1],"left{background:#fff;border:",[0,1]," solid #d3d3d3;color:#333;font-family:PingFangSC-Regular;font-weight:400;margin-right:",[0,18],"}\n.",[1],"control-btn.",[1],"right{background:#ffd100;border:",[0,1]," solid #ffd100;color:#222426;font-family:PingFangSC-Medium;font-weight:500}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxss:1:734)",{path:"./paotui/modules/component/closedAoiRecommendSlide/closedAoiRecommendSlide.wxss"});
}