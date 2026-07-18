$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tms-tabs-container '],[[2,'&&'],[[7],[3,'growHeight']],[1,'height-grow']]])
Z([3,'tabs-root'])
Z([3,'sticky-class'])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([a,[[2,'&&'],[[7],[3,'widthShrink']],[1,'shrink-mode']],[3,' title-scroll-view']])
Z([3,'scroll-view'])
Z([[7],[3,'titleX']])
Z([1,false])
Z([3,'title-body'])
Z([3,'tabs-body'])
Z([3,''])
Z([3,'item'])
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onClickTab'])
Z([3,'title-cell-body'])
Z([[7],[3,'index']])
Z([a,[[2,'?:'],[[2,'!'],[[7],[3,'widthShrink']]],[[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'cellWidth']]],[1,'px;']],[1,'']],[3,';'],[[6],[[7],[3,'item']],[3,'style']],[3,';']])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'title']],[3,' ']])
Z([3,'indicator'])
Z([a,[3,'left:'],[[7],[3,'indicatorX']],[3,'px;'],[[7],[3,'indicatorStyle']],z[18][2]])
Z([3,'content-container'])
Z([3,'onTouchCancel'])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'content-body'])
Z([a,[3,'transform:translateX('],[[7],[3,'translateX']],[3,'px);transition-duration:'],[[7],[3,'duration']],[3,'ms;']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./modules/aiquting/copy-tms-ui/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var lSN=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var aTN=_mz(z,'tms-sticky',['class',2,'disabled',1,'offsetTop',2],[],e,s,gg)
var tUN=_mz(z,'scroll-view',['enhanced',-1,'scrollWithAnimation',-1,'scrollX',-1,'class',5,'id',1,'scrollLeft',2,'showScrollbar',3],[],e,s,gg)
var eVN=_mz(z,'view',['class',9,'id',1,'style',2],[],e,s,gg)
var bWN=_v()
_(eVN,bWN)
var oXN=function(oZN,xYN,f1N,gg){
var h3N=_mz(z,'view',['bind:tap',15,'class',1,'data-index',2,'style',3],[],oZN,xYN,gg)
var o4N=_oz(z,19,oZN,xYN,gg)
_(h3N,o4N)
_(f1N,h3N)
return f1N
}
bWN.wxXCkey=2
_2z(z,13,oXN,e,s,gg,bWN,'item','index','index')
var c5N=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
_(eVN,c5N)
_(tUN,eVN)
_(aTN,tUN)
_(lSN,aTN)
var o6N=_n('view')
_rz(z,o6N,'class',22,e,s,gg)
var l7N=_mz(z,'view',['bind:touchcancel',23,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'style',5],[],e,s,gg)
var a8N=_n('slot')
_(l7N,a8N)
_(o6N,l7N)
_(lSN,o6N)
_(r,lSN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = [$gwx1_XC_26, './modules/aiquting/copy-tms-ui/tabs/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxml'] = $gwx1_XC_26( './modules/aiquting/copy-tms-ui/tabs/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/aiquting/copy-tms-ui/tabs/index.wxss'] = setCssToHead([".",[1],"tms-safe-area-top{padding-top:env(safe-area-inset-top)}\n.",[1],"tms-safe-area-bottom{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"flex-col-hc,.",[1],"flex-col-vhc{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-col-vhc{-webkit-justify-content:center;justify-content:center}\n.",[1],"tms-tabs-container .",[1],"shrink-mode .",[1],"title-body{-webkit-justify-content:flex-start;justify-content:flex-start;min-width:unset}\n.",[1],"tms-tabs-container .",[1],"title-scroll-view{background:var(--tabs-tab-background,#fff)}\n.",[1],"tms-tabs-container .",[1],"title-body{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;font-size:var(--tabs-tab-font-size,",[0,28],");-webkit-justify-content:space-around;justify-content:space-around;min-width:100%;position:relative;width:auto}\n.",[1],"tms-tabs-container .",[1],"title-cell-body{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:center;justify-content:center;overflow:hidden;padding:var(--tabs-tab-padding,",[0,10]," ",[0,20]," ",[0,30],");text-overflow:ellipsis;white-space:nowrap}\n.",[1],"tms-tabs-container .",[1],"indicator{background:var(--tabs-indicator-background,#ee0a24);border-radius:9999px;bottom:",[0,16],";height:var(--tabs-indicator-height,",[0,4],");left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);transition:left .6s ease;width:var(--tabs-indicator-width,",[0,40],")}\n.",[1],"tms-tabs-container .",[1],"content-container{overflow:hidden}\n.",[1],"tms-tabs-container .",[1],"content-container .",[1],"content-body{display:-webkit-inline-flex;display:inline-flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;-webkit-justify-content:flex-start;justify-content:flex-start;transition:-webkit-transform .5s ease;transition:transform .5s ease;transition:transform .5s ease,-webkit-transform .5s ease;width:-webkit-fit-content;width:fit-content}\n.",[1],"height-grow{display:-webkit-flex;display:flex;-webkit-flex-flow:column nowrap;flex-flow:column nowrap;-webkit-flex-grow:1;flex-grow:1;height:100%}\n.",[1],"height-grow .",[1],"sticky-class{-webkit-flex-shrink:0;flex-shrink:0}\n.",[1],"height-grow .",[1],"content-container{-webkit-flex-grow:1;flex-grow:1;-webkit-flex-shrink:1;flex-shrink:1}\n.",[1],"height-grow .",[1],"content-container .",[1],"content-body{height:100%}\n",],undefined,{path:"./modules/aiquting/copy-tms-ui/tabs/index.wxss"});
}