$gwx_XC_137=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_137 || [];
function gz$gwx_XC_137_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_137_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_137_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_137_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([1,true])
Z(z[1])
Z([3,'摩托车'])
Z([[7],[3,'newCarShadingWord']])
Z([1,11])
Z([[7],[3,'current']])
Z([[7],[3,'pageHeight']])
Z([[7],[3,'tabsHeight']])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_137_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_137_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_137=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_137=true;
var x=['./pages/moto/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_137_1()
var xQGB=_n('view')
_rz(z,xQGB,'class',0,e,s,gg)
var oRGB=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(xQGB,oRGB)
var fSGB=_mz(z,'search-box',['newCarShadingWord',4,'sourceid',1],[],e,s,gg)
_(xQGB,fSGB)
var cTGB=_mz(z,'moto-bike',['currentName',6,'pageHeight',1,'tabsHeight',2],[],e,s,gg)
_(xQGB,cTGB)
_(r,xQGB)
var hUGB=_mz(z,'app-user-login',['bind:userinfo',9,'id',1],[],e,s,gg)
_(r,hUGB)
var oVGB=_n('app-privacy-setting')
_rz(z,oVGB,'id',11,e,s,gg)
_(r,oVGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_137";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_137();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moto/index.wxml'] = [$gwx_XC_137, './pages/moto/index.wxml'];else __wxAppCode__['pages/moto/index.wxml'] = $gwx_XC_137( './pages/moto/index.wxml' );
	;__wxRoute = "pages/moto/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moto/index.js";define("pages/moto/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../utils/util")),n=a(require("../../service/favorite")),i=require("../../utils/shadingWord");function a(e){return e&&e.__esModule?e:{default:e}}var o,s=getApp().globalData,u=s.windowWidth,p=s.navigationBarHeight;Page({data:{pageHeight:"height: 100%;",tabsHeight:parseInt(88*u/750+p),current:"moto"},onLoad:function(){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_motor_first_page_pv");var e=n.default.getMotoHistorySeriesItems();e.length&&getApp().ah_stat().Event.stat("evt","show","auto_mini_motor_first_page_history_show",{seriesid:e.map((function(e){return e.id})).join(","),brand:e.map((function(e){return e.name})).join(",")})},onShow:(o=t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,i.newCarShadingWord)();case 2:r=e.sent,this.setData({newCarShadingWord:r});case 4:case"end":return e.stop()}}),t,this)}))),function(){return o.apply(this,arguments)}),onHide:function(){},onUnload:function(){},onShareTimeline:function(){var e=this.options;return{title:"摩托车频道-摩托车车型大全，覆盖品牌全面，一键查询经销商底价",query:r.default.setQueryParam(e).replace("?",""),imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/motuoche.jpg"}},onShareAppMessage:function(){return{title:"摩托车频道-摩托车车型大全，覆盖品牌全面，一键查询经销商底价",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/motuoche.jpg",path:"/pages/moto/index"}}});
},{isPage:true,isComponent:true,currentFile:'pages/moto/index.js'});require("pages/moto/index.js");