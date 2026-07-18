$gwx106_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx106_XC_10 || [];
function gz$gwx106_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx106_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx106_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx106_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx106_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx106_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx106_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx106_XC_10=true;
var x=['./poi/pages/webview/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx106_XC_10_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(r,o0B)
if(_oz(z,1,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx106_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx106_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['poi/pages/webview/h5.wxml'] = [$gwx106_XC_10, './poi/pages/webview/h5.wxml'];else __wxAppCode__['poi/pages/webview/h5.wxml'] = $gwx106_XC_10( './poi/pages/webview/h5.wxml' );
	;__wxRoute = "poi/pages/webview/h5";__wxRouteBegin = true;__wxAppCurrentFile__="poi/pages/webview/h5.js";define("poi/pages/webview/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../common/tools/utils"),n=require("../../extend/extend"),o=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),a=e(require("../../common/lxSDK")),i=require("../../common/tools/url"),u=e(require("../../components/loading/loading"));require("../../../npm/regenerator-runtime/runtime.js");function l(e,r){var t;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(t=function(e,r){if(!e)return;if("string"==typeof e)return s(e,r);var t=Object.prototype.toString.call(e).slice(8,-1);"Object"===t&&e.constructor&&(t=e.constructor.name);if("Map"===t||"Set"===t)return Array.from(e);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return s(e,r)}(e))||r&&e&&"number"==typeof e.length){t&&(e=t);var n=0;return function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}return(t=e[Symbol.iterator]()).next.bind(t)}function s(e,r){(null==r||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}var c=require("../../npm/@mtfe/mt-poi-api/index.js").getApp;(0,n.MyPage)({data:{url:null,showWebview:!0,canIUseWebView:(0,t.canIUse)("web-view",!1)},onLoad:function(e){var t,n,o,a,l,s,d,m,f;return r().async((function(b){for(;;)switch(b.prev=b.next){case 0:if(t=e.weburl,n=e.token,o=e.poi_ug_2_mer_login_token,a=t&&-1===t.indexOf("https://")?decodeURIComponent(t):t,u.default.show(),"!"!==n){b.next=8;break}return b.next=6,r().awrap(c().getUserInfo());case 6:l=b.sent,a=(0,i.stringify)(a,{token:l.token,userId:l.userId});case 8:if("!"!==o){b.next=16;break}return s=(0,i.parse)(a),d=s.query,m={},d.bgSource&&(m.bgSource=d.bgSource),b.next=14,r().awrap(c().getBLoginToken(m));case 14:f=b.sent,a=(0,i.stringify)(a,{poi_ug_2_mer_login_token:f});case 16:this.perfFMP({url:a}),u.default.hide();case 18:case"end":return b.stop()}}),null,this,null,Promise)},getMessage:function(e){var r=this,t=e.detail.data;console.log("[web-view]getMessage:",t);for(var n,a=function(){var e=n.value;"poi-share"===e.type?r.shareParam=e:e.type&&setTimeout((function(){o.default.emit(e.type,e)}),0)},i=l(t);!(n=i()).done;)a()},onShareAppMessage:function(e){if(this.shareParam){var r=this.shareParam,t=r.lxData,n=r.data;return null!=t&&t.bid&&null!=t&&t.cid?(t.valLab||(t.valLab={}),t.valLab.custom||(t.valLab.custom={}),t.valLab.custom.sharepagelink=e.webViewUrl,a.default.getPage(t.cid),a.default.moduleClick(t.bid,t.valLab,t.options)):console.error("[web-view]分享必传cid和bid"),n}return{type:0,url:e.webViewUrl}},webloaded:function(e){console.log(e)},webLoadError:function(e){console.error(e)}});
},{isPage:true,isComponent:true,currentFile:'poi/pages/webview/h5.js'});require("poi/pages/webview/h5.js");