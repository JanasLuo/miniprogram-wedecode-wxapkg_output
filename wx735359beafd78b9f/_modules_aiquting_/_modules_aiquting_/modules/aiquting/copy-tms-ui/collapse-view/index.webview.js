$gwx1_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_21 || [];
function gz$gwx1_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverLay'])
Z([[7],[3,'control']])
Z([a,[3,'overflow:visible;padding:0;background:transparent;'],[[2,'?:'],[[2,'!'],[[7],[3,'popup']]],[[7],[3,'staticPopupStyle']],[1,'']],[3,';'],[[7],[3,'popupStyle']]])
Z([[2,'?:'],[[7],[3,'popup']],[[7],[3,'popupDuration']],[1,0]])
Z([[2,'!'],[[7],[3,'cover']]])
Z([[7],[3,'lockScroll']])
Z([1,false])
Z([[2,'||'],[[7],[3,'show']],[[2,'&&'],[[2,'!'],[[7],[3,'popup']]],[[7],[3,'already']]]])
Z(z[6])
Z([[7],[3,'zIndex']])
Z([3,'collapse-root'])
Z([3,'placeholder'])
Z([[7],[3,'popup']])
Z([3,'collapse-root-container'])
Z([3,'virtual-view'])
Z([a,[3,'height:'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'calc('],[[7],[3,'collapseHeight']]],[1,' + ']],[[7],[3,'threshold']]],[1,'px);']],z[2][3]])
Z([3,'virtual-view virtual-max-height-view'])
Z([a,z[15][1],[[7],[3,'maxHeight']],z[2][3]])
Z([[6],[[7],[3,'eventWxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'eventWxs']],[3,'onLockScrollChange']])
Z([3,'collapse-scroll-container container-class'])
Z(z[5])
Z([[7],[3,'animateDuration']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchEnd']])
Z(z[23])
Z([[6],[[7],[3,'wxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchDown']])
Z([[6],[[7],[3,'wxs']],[3,'animateDurationChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseChange']])
Z([[6],[[7],[3,'wxs']],[3,'collapseHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'disableChange']])
Z([[6],[[7],[3,'wxs']],[3,'enableNumberChange']])
Z([[6],[[7],[3,'wxs']],[3,'init']])
Z([[6],[[7],[3,'wxs']],[3,'maxHeightChange']])
Z([[6],[[7],[3,'wxs']],[3,'thresholdChange']])
Z([[6],[[7],[3,'wxs']],[3,'resize']])
Z([3,'collapse-full-height-content'])
Z([[7],[3,'collapse']])
Z([[7],[3,'collapseHeight']])
Z([[7],[3,'disable']])
Z([[7],[3,'enableNumber']])
Z([[7],[3,'init']])
Z(z[17][2])
Z([[7],[3,'threshold']])
Z([[7],[3,'wxsResize']])
Z([3,'collapse-bottom-body'])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_21=true;
var x=['./modules/aiquting/copy-tms-ui/collapse-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_21_1()
var oLM=_mz(z,'tms-popup',['bind:on-click-overlay',0,'control',1,'customStyle',1,'duration',2,'hideCover',3,'lockScroll',4,'round',5,'show',6,'showCloseIcon',7,'zIndex',8],[],e,s,gg)
var lMM=_n('view')
_rz(z,lMM,'class',10,e,s,gg)
var aNM=_mz(z,'view',['class',11,'hidden',1],[],e,s,gg)
_(lMM,aNM)
var tOM=_n('view')
_rz(z,tOM,'class',13,e,s,gg)
var ePM=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
_(tOM,ePM)
var bQM=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
_(tOM,bQM)
var oRM=_mz(z,'scroll-view',['scrollY',-1,'bind:touchmove',18,'change:lockScroll',1,'class',2,'lockScroll',3],[],e,s,gg)
var xSM=_mz(z,'view',['animateDuration',22,'bind:touchcancel',1,'bind:touchend',2,'bind:touchmove',3,'bind:touchstart',4,'change:animateDuration',5,'change:collapse',6,'change:collapseHeight',7,'change:disable',8,'change:enableNumber',9,'change:init',10,'change:maxHeight',11,'change:threshold',12,'change:wxsResize',13,'class',14,'collapse',15,'collapseHeight',16,'disable',17,'enableNumber',18,'init',19,'maxHeight',20,'threshold',21,'wxsResize',22],[],e,s,gg)
var oTM=_n('slot')
_(xSM,oTM)
_(oRM,xSM)
_(tOM,oRM)
var fUM=_n('view')
_rz(z,fUM,'class',45,e,s,gg)
var cVM=_n('slot')
_rz(z,cVM,'name',46,e,s,gg)
_(fUM,cVM)
_(tOM,fUM)
_(lMM,tOM)
_(oLM,lMM)
_(r,oLM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.wxml'] = [$gwx1_XC_21, './modules/aiquting/copy-tms-ui/collapse-view/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.wxml'] = $gwx1_XC_21( './modules/aiquting/copy-tms-ui/collapse-view/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/aiquting/copy-tms-ui/collapse-view/index.wxss'] = setCssToHead([".",[1],"tms-safe-area-top{padding-top:env(safe-area-inset-top)}\n.",[1],"tms-safe-area-bottom{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"flex-col-hc,.",[1],"flex-col-vhc{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-col-vhc{-webkit-justify-content:center;justify-content:center}\n.",[1],"collapse-root{position:relative}\n.",[1],"collapse-root-container{box-shadow:0 -6px 20px 0 rgba(0,23,56,.05);display:-webkit-flex;display:flex;-webkit-flex-flow:column nowrap;flex-flow:column nowrap;max-height:",[0,790],";overflow:hidden;position:relative;width:100%}\n.",[1],"collapse-root-container .",[1],"virtual-view{bottom:0;left:0;opacity:0;pointer-events:none;position:absolute;right:0;-webkit-user-select:none;user-select:none}\n.",[1],"collapse-root-container .",[1],"collapse-scroll-container{-webkit-flex-shrink:1;flex-shrink:1;overflow:hidden;transition-property:-webkit-transform;transition-property:transform;transition-property:transform,-webkit-transform}\n.",[1],"collapse-root-container .",[1],"collapse-scroll-container .",[1],"collapse-full-height-content{display:-webkit-flex;display:flex;-webkit-flex-flow:column nowrap;flex-flow:column nowrap;overflow:hidden}\n.",[1],"collapse-scrollable{bottom:0;box-shadow:0 0 0 0;left:0;overflow:visible;position:absolute;right:0}\n.",[1],"collapse-scrollable .",[1],"collapse-scroll-container{background:var(--collapse-view-background,#fff);left:0;position:absolute;right:0}\n.",[1],"collapse-scrollable .",[1],"collapse-bottom-body{bottom:0;left:0;position:absolute;right:0}\n.",[1],"collapse-bottom-body{-webkit-flex-shrink:0;flex-shrink:0;position:relative;z-index:2}\n",],undefined,{path:"./modules/aiquting/copy-tms-ui/collapse-view/index.wxss"});
}