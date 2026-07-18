$gwx69_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_49 || [];
function gz$gwx69_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bind-layer'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_49=true;
var x=['./pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_49_1()
var o8Q=_n('bind-layer')
_rz(z,o8Q,'id',0,e,s,gg)
_(r,o8Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.wxml'] = [$gwx69_XC_49, './pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.wxml'] = $gwx69_XC_49( './pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.js";define("pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},e=require("../../../../../../bases/component.js"),t=function(o){if(o&&o.__esModule)return o;var e={};if(null!=o)for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t]);return e.default=o,e}(require("../../../../../../common/url_utils")),n=require("@base/cookie"),c=function(o){return o&&o.__esModule?o:{default:o}}(require("../behavior.js")),l=require("../api"),i=getApp();new e.JDComponent({behaviors:[c.default],properties:{list:Object,query:Object,pageId:String},ready:function(){this.initLoginLayer()},methods:{initLoginLayer:function(){var o=this,e={source:"glb"};(0,l.checkLoginStatus)(e).then(function(e){o._emitComponentEvent({floorId:o.data.list.floorId,name:o.data.list.name,status:0,message:"半屏登录浮层:加载成功"}),console.log("%c checkLoginStatus: ","color: orange",e),e&&0===e.code&&0===e.subCode&&e.data&&(0===e.data.loginStatus||1===e.data.loginStatus&&1==e.data.accountType)&&o.$setTimeout(function(){o.selectComponent("#bind-layer").showLayer({isShowLayer:!0,sceneid:(0,n.get)("wxapp_scene")||"",channel:"glbmpm"+o.data.pageId,returnUrl:o.getUrl(),layerZIndex:8200,onCloseLayer:function(){console.log("%c 1、callback init onCloseLayer","color: yellow")},onSwitchLater:function(){console.log("%c 2、callback init onSwitchLater","color: yellow")},onBindSuccess:function(){console.log("%c 3、callback init onBindSuccess","color: yellow"),i.event.emit("market:component:refresh")},onBindFail:function(){console.log("%c 4、callback init onBindFail","color: yellow")},onSwitchSuccess:function(){console.log("%c 5、callback init onSwitchSuccess","color: yellow"),i.event.emit("market:component:refresh")},onSwitchFail:function(){console.log("%c 6、callback init onSwitchFail","color: yellow")}})},1e3)}).catch(function(e){o._emitComponentEvent({floorId:o.data.list.floorId,name:o.data.list.name,status:1,message:"半屏登录浮层:加载失败"}),console.log("%c checkLoginStatus: ","color: yellow",e)})},getUrl:function(){var e=getCurrentPages(),n=e[e.length-1].route,c=e[e.length-1].options;return"object"==(void 0===c?"undefined":o(c))&&c&&(n=(n=t.setUrlParamByObject(n,c)).replace(/(https?:)?\/\//,"/")),n}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.js'});require("pages/marketing/glb/components/jdc-loginLayer/skin1/jdc-loginLayer.js");