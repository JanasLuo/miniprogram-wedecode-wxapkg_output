$gwx21_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_7 || [];
function gz$gwx21_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_7=true;
var x=['./pages/hotelplanning/market/authorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/authorize/index.wxml'] = [$gwx21_XC_7, './pages/hotelplanning/market/authorize/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/authorize/index.wxml'] = $gwx21_XC_7( './pages/hotelplanning/market/authorize/index.wxml' );
	;__wxRoute = "pages/hotelplanning/market/authorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/authorize/index.js";define("pages/hotelplanning/market/authorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js"),t=require("../../common/utils/util"),o=require("../../common/utils/url.js"),n=require("../../common/utils/storage.js");(0,e.CPage)({data:{hiddenAll:!0,canIUseProfile:wx.canIUse("getUserProfile")},pageId:"10650080116",onLoad:function(e){var t=this;this.options=e;var o=decodeURIComponent(e.title||"携程酒店");if(wx.setNavigationBarTitle({title:o}),this.data.canIUseProfile){var i=n.getStorage("CUT_PRICE_SAVE_USER_INFO");i?t.gotoEvent(i):t.setData({hiddenAll:!1})}else wx.getSetting({success:function(e){wx.j("bBn"),e.authSetting["scope.userInfo"]?wx.getUserInfo({success:function(e){wx.j("zrZ"),e.userInfo&&t.gotoEvent(e.userInfo)}}):t.setData({hiddenAll:!1})}})},onGotUserInfo:function(e){var t=this;if(wx.j("56C"),this.data.canIUseProfile&&!n.getStorage("CUT_PRICE_SAVE_USER_INFO"))wx.getUserProfile({desc:"获取您的头像昵称",success:function(e){wx.j("Vee"),e.userInfo&&(n.setStorage("CUT_PRICE_SAVE_USER_INFO",e.userInfo),t.gotoEvent(e.userInfo))}});else{var o=this.data.canIUseProfile?n.getStorage("CUT_PRICE_SAVE_USER_INFO"):e.detail.userInfo;o&&this.gotoEvent(o)}},formSubmit:function(t){wx.j("vyX");var o=t.detail.formId;try{e.cwx.mkt.saveUserFormID(o,2)}catch(t){console.error("上传formid失败",t)}},gotoEvent:function(n){wx.j("xTT");var i=t.clone(this.options),r=i.prefix,a=i.title;delete i.prefix,delete i.title;var s=t.extend({band:1,avatar:encodeURIComponent(encodeURIComponent(n.avatarUrl)),nick:encodeURIComponent(encodeURIComponent(n.nickName))},i||{},!0),c=o.param(s),l={needLogin:!0,title:encodeURIComponent(a),url:"".concat(r).concat(encodeURIComponent("?".concat(c)))},I="../../../hotel/components/webview/webview?data=".concat(JSON.stringify(l));e.cwx.navigateTo({url:I})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/market/authorize/index.js'});require("pages/hotelplanning/market/authorize/index.js");