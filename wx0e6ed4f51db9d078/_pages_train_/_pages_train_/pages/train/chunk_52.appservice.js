$gwx45_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_48 || [];
function gz$gwx45_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_48=true;
var x=['./pages/train/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/webview/webview.wxml'] = [$gwx45_XC_48, './pages/train/webview/webview.wxml'];else __wxAppCode__['pages/train/webview/webview.wxml'] = $gwx45_XC_48( './pages/train/webview/webview.wxml' );
	;__wxRoute = "pages/train/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/webview/webview.js";define("pages/train/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../@babel/runtime/helpers/createClass"),a=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/assertThisInitialized"),t=require("../../../@babel/runtime/helpers/inherits"),l=require("../../../@babel/runtime/helpers/createSuper"),s=e(require("../../../cwx/component/cwebview/CWebviewBaseClass")),n=require("../common/trainConfig");(new(function(e){t(o,e);var s=l(o);function o(){var e;return a(this,o),e=s.call(this),wx.j("VQ0"),Object.assign(i(e),{webPostMessage:function(e){wx.j("gCJ"),console.log("TRN data:"+e),this.data.bridgeIns&&this.data.bridgeIns(e)},onReady:function(){var e=this.data,r=e.bgColor,a=void 0===r?"":r,i=e.ftColor,t=void 0===i?"":i,l=e.title,s=void 0===l?"":l;a=a?a.includes("#")?a:"#"+a:"",t=t?t.includes("#")?t:"#"+t:"",s&&wx.setNavigationBarTitle({title:s}),(a||t)&&wx.setNavigationBarColor({backgroundColor:a||"#0086F6",frontColor:t||"#ffffff"})},onShow:function(){var e,r,a=this;null!==n.shared&&void 0!==n.shared&&null!==(e=n.shared.webviewData)&&void 0!==e&&e.needReload&&null!==n.shared&&void 0!==n.shared&&null!==(r=n.shared.webviewData)&&void 0!==r&&r.reloadUrl&&(this.setData({url:""}),setTimeout((function(){var e;wx.j("0WJ"),a.setData({url:a.urlRewrite(null===n.shared||void 0===n.shared||null===(e=n.shared.webviewData)||void 0===e?void 0:e.reloadUrl)}),n.shared.webviewData=null}),400))}}),e}return r(o)}(s.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/train/webview/webview.js'});require("pages/train/webview/webview.js");