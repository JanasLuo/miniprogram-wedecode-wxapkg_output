$gwx_XC_127=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_127 || [];
function gz$gwx_XC_127_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_127_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_127_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_127_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handlePostMessage'])
Z([[7],[3,'viewSrc']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_127_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_127_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_127=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_127=true;
var x=['./pages/common/webview-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_127_1()
var fE0=_mz(z,'a',['bind:message',0,'src',1],[],e,s,gg)
_(r,fE0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_127";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_127();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/webview-page/index.wxml'] = [$gwx_XC_127, './pages/common/webview-page/index.wxml'];else __wxAppCode__['pages/common/webview-page/index.wxml'] = $gwx_XC_127( './pages/common/webview-page/index.wxml' );
	;__wxRoute = "pages/common/webview-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/webview-page/index.js";define("pages/common/webview-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("u1mO",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{u1mO:function(e,t,s){s.r(t);var a=s("2wjL"),i=s("42EB"),o=s("GFyo"),r=s("Yt9W"),d=s("z24M");Page({onLoad(e){if(void 0===e&&(e={}),e.title&&wx.setNavigationBarTitle({title:decodeURIComponent(e.title)}),e.src=e.src||e.url,e.src){var t=decodeURIComponent(e.src);if("tableBooking"===e.type){var{latitude:s="",longitude:i=""}=e,o="MINAPP-FREE-"+Object(d.a)("userVersion");t=a.a.add(t,{latitude:s,longitude:i,retailSource:o})}this.setData({viewSrc:t})}this.setWebviewLog(),this.__webviewMsg={},this._isNeedLog=!1},onShow(){this._isNeedLog&&this.enterPageLog()},setWebviewLog(){getApp().request({path:"/wscgoods/weapp/get-page-gray-release.json",query:{pageKey:"weapp-log-shop"}}).then(e=>{this._isNeedLog=e,e&&this.enterPageLog()})},enterPageLog(){Object(r.d)("pages/common/webview-page/index","",{},"weappWebview")},handlePostMessage(e){i.a.call(this,e.detail.data||[]),e.detail.data.forEach(e=>{"chosenAppointment"===e.type?Object(o.g)("chosenAppointment",e):e.checkedStudent&&Object(o.g)("recentSelectedStudent",e.checkedStudent)})},onShareAppMessage(){var{src:e,url:t}=this.options||{},s=e||t,i=s?a.a.add("/"+this.route,{src:s}):"/packages/home/dashboard/index";return this.__webviewMsg["ZNB.share"]||{path:i}}})}}));
},{isPage:true,isComponent:true,currentFile:'pages/common/webview-page/index.js'});require("pages/common/webview-page/index.js");