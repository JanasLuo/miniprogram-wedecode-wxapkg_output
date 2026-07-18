$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseHowToFind'])
Z([[7],[3,'howToFindPopupIsShow']])
Z([1,false])
Z([3,'tabChange'])
Z([[7],[3,'aiqutingVersionList']])
Z([3,'index'])
Z([1,3])
Z([[6],[[7],[3,'item']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var fS=_mz(z,'tms-popup',['bind:on-click-overlay',0,'show',1,'showCloseIcon',1],[],e,s,gg)
var cT=_n('tms-tabs')
_rz(z,cT,'bind:on-tab-change',3,e,s,gg)
var hU=_v()
_(cT,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'tms-tab',['scrollThreshold',6,'title',1],[],oX,cW,gg)
_(lY,t1)
return lY
}
hU.wxXCkey=4
_2z(z,4,oV,e,s,gg,hU,'item','index','index')
_(fS,cT)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'] = [$gwx1_XC_4, './modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'];else __wxAppCode__['modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml'] = $gwx1_XC_4( './modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.wxml' );
	;__wxRoute = "modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js";define("modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp({allowDefault:!0}).tms.getReporter();Component({properties:{howToFindPopupIsShow:Boolean},data:{aiqutingVersionList:[{title:"爱趣听3.2",value:"v3.2.png"},{title:"爱趣听3.0",value:"v3.0.png"},{title:"爱趣听2.x",value:"v2.x.png"}]},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{onCloseHowToFind:function(t){this.setData({isShow:!1}),this.triggerEvent("HowToFindPopupStatus",this.data.isShow)},tabChange:function(e){var i=this.data.aiqutingVersionList[e.detail.index].title.replace("爱趣听","");t.report2("dailymix_howtofind_tab_click",{tab_name:i})}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"listeneveryday-how-to-find"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js'});require("modules/aiquting/components/listeneveryday-how-to-find/listeneveryday-how-to-find.js");