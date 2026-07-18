$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'src']],[[7],[3,'url']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./components/webView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/webView.wxml'] = [$gwx_XC_21, './components/webView.wxml'];else __wxAppCode__['components/webView.wxml'] = $gwx_XC_21( './components/webView.wxml' );
	;__wxRoute = "components/webView";__wxRouteBegin = true;__wxAppCurrentFile__="components/webView.js";define("components/webView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../@babel/runtime/helpers/Arrayincludes"),(global.webpackJsonp=global.webpackJsonp||[]).push([["components/webView"],{"1e36":function(e,n,t){t.r(n);var o=t("d3bc"),i=t("4ef0"),l=t("9051"),a=t("ed09"),c=t("58e0").BISTAT,s=void 0===c?{}:c,d={props:{src:{type:String,default:""},isMpPlugin:{type:Boolean,default:!1}},setup:function(){return Object(a.onMounted)((function(){var e=getCurrentPages();(null==e?void 0:e.length)>9&&o.mpReporter.log("webview_load_page_max")})),{}},computed:{url:function(){var e,n,t,i,a,c,d;if(!this.src)return"";var r=this.src,p=(null===(e=wx)||void 0===e||null===(n=e.getEnterOptionsSync)||void 0===n||null===(t=n.call(e))||void 0===t?void 0:t.scene)||(null===(i=wx)||void 0===i||null===(a=i.getLaunchOptionsSync)||void 0===a||null===(c=a.call(i))||void 0===c?void 0:c.scene)||"";if([1265,1266].includes(+p)&&null!==(d=r)&&void 0!==d&&d.startsWith("https%3")&&(r=decodeURIComponent(r)),!this.isMpPlugin){var u=r.split("#/"),v=2===u.length?u[1]:u[0];if((r="".concat(r).concat(v.includes("?")?"&":"?","xcx_scene=").concat(p)).includes("srcsite=")||(r+="&srcsite=zxgxcx_h5"),r.includes("wzq/aics-cloud/xiaomi/page.do")){var m=Object(o.getPlatformInfo)(),g=m.mpVersion,h=m.sdkVersion,f=m.phoneModel;r+="&mp_version=".concat(encodeURIComponent(g),"&sdk_version=").concat(encodeURIComponent(h),"&phone_model=").concat(encodeURIComponent(f))}if(!/stat=|stat_data=/.test(r)){var b,_=(null===(b=l.e.store)||void 0===b?void 0:b.channelId)||{},w=(null==_?void 0:_[s.BI_STAT_O])||"";w&&(r+="&stat_data=".concat(w))}}return r}},methods:{handleError:function(e){if(this.$emit("error",e),!this.isMpPlugin)try{var n,t=(Object(i.a)()||{}).path,l="pages/index/trade"===(void 0===t?"":t)?"trade_page_webview_load_failed":"webview_load_failed";o.mpReporter.log(l,{ext3:JSON.stringify((null==e?void 0:e.detail)||{})}),"web-view load failed due to not in domain list"===(null==e||null===(n=e.detail)||void 0===n?void 0:n.errMsg)&&o.mpReporter.log("WEBVIWE_URL_NOT_IN_DOMAIN_LIST",{ext3:JSON.stringify((null==e?void 0:e.detail)||{})})}catch(e){}},handleMessage:function(e){this.$emit("message",e)},handleLoad:function(e){this.$emit("load",e)}}},r=t("2877"),p=Object(r.a)(d,(function(){this.$createElement;this._self._c}),[],!1,null,"b60006bc",null);n.default=p.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/webView-create-component",{"components/webView-create-component":function(e,n,t){t("543d").createComponent(t("1e36"))}},[["components/webView-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/webView.js'});require("components/webView.js");