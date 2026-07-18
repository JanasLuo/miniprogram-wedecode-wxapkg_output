$gwx20_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_7 || [];
function gz$gwx20_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_7=true;
var x=['./pages/hotel/components/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/components/webview/webview.wxml'] = [$gwx20_XC_7, './pages/hotel/components/webview/webview.wxml'];else __wxAppCode__['pages/hotel/components/webview/webview.wxml'] = $gwx20_XC_7( './pages/hotel/components/webview/webview.wxml' );
	;__wxRoute = "pages/hotel/components/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/components/webview/webview.js";define("pages/hotel/components/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../cwx/cwx.js"),t=e(require("../../common/utils/url.js"));(0,r.CPage)({pageId:"10320674802",checkPerformance:!0,data:{canWebView:r.cwx.canIUse("web-view"),pageName:"cwebview",url:"",wsg:"",isNavigate:!0,loginErrored:!1,loginErrorUrl:""},showUrlError:function(){wx.j("8b4"),this.setData({url:"",wsg:"目标地址出了点问题，请重新打开该页面"})},onLoad:function(e){var a=this,i=e.data;if("string"==typeof i)try{i=JSON.parse(i)}catch(e){this.showUrlError()}var o=this.processUrl(decodeURIComponent(i.url),i.query||{}),n=decodeURIComponent(i.title||"");if(o.length<=0)return this.showUrlError();var s=i.needLogin||t.default.getUrlParam(o,"needlogin")||t.default.getUrlParam(o,"needauth")||!1,l=i.isNavigate||!0,d=i.loginErrorUrl||"",c=i.image?decodeURIComponent(i.image):"",g=i.hideShare,h=i.hideHome;g&&wx.hideShareMenu&&wx.hideShareMenu(),h&&wx.hideHomeButton(),this.setData({isNavigate:l,loginErrorUrl:d,image:c,title:n,orderid:i.orderid||0}),r.cwx.syncLogin.load({url:o,isLogin:s,loginErrorUrl:d,success:function(e){wx.j("HAG"),a.webLoadUrl(e)},fail:function(e){wx.j("Pyp"),l?r.cwx.navigateBack():a.webLoadUrl(e)}})},webLoadUrl:function(e){wx.j("EjU"),this.setData({url:e})},webPostMessage:function(e){},processUrl:function(e,a){wx.j("TDu");var i=r.cwx.cwx_mkt.openid;if(a.mine=0,a.wemp=1,a.mktshare){var o=JSON.parse(r.cwx.util.mktBase64Decode(a.mktshare.replace(/\(\)/g,"="))).fromopenid;a.mine=i===o?1:0}return t.default.setParams(e,{q:r.cwx.util.mktBase64Encode(JSON.stringify(a)),mktopenid:i})},onShareAppMessage:function(e){var r=this.getPageStack().pop(),t=encodeURIComponent(e.webViewUrl),a="";this.data.image&&(a=encodeURIComponent(this.data.image)),r+="?image="+a+"&data="+JSON.stringify({url:t});var i=this.data.image,o=this.data.title,n={path:r};return i&&(n.imageUrl=i),o&&(n.title=o),n},onShow:function(){this.data.loginErrored&&(this.setData({loginErrored:!1}),this.data.loginErrorUrl.length>0&&this.data.loginErrorUrl!==this.data.url&&this.webLoadUrl(this.data.loginErrorUrl))}});
},{isPage:true,isComponent:true,currentFile:'pages/hotel/components/webview/webview.js'});require("pages/hotel/components/webview/webview.js");