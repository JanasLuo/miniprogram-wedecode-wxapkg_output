$gwx51_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_3 || [];
function gz$gwx51_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_3=true;
var x=['./pages/playyard/component/toast/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_3_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = [$gwx51_XC_3, './pages/playyard/component/toast/_index.wxml'];else __wxAppCode__['pages/playyard/component/toast/_index.wxml'] = $gwx51_XC_3( './pages/playyard/component/toast/_index.wxml' );
	;__wxRoute = "pages/playyard/component/toast/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/component/toast/_index.js";define("pages/playyard/component/toast/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var o=arguments[i];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},o=getApp(),n={type:"",text:"",imageUrl:"",maskCloseable:!1,duration:2e3};Component({data:{show:!1},methods:{hideToast:function(){this.setData(i({show:!1},n))},showToast:function(i,o){var s=this;if("string"==typeof i){var e={type:"text",text:i};this.setData(e)}"object"===(void 0===i?"undefined":t(i))&&(i.type=i.type||"text",this.setData(i)),this.setData({show:!0});var a=i.duration,h=void 0===a?n.duration:a;if(h){var r=null;r&&clearTimeout(r),r=setTimeout((function(){s.hideToast(),o&&"function"==typeof o&&o()}),h)}}},created:function(){this.isBind||(o.on("SHOW_TOAST",this.showToast.bind(this)),o.on("HIDE_TOAST",this.hideToast.bind(this)),this.isBind=!0)},attached:function(){this.setData(n)},pageLifetimes:{show:function(){this.isBind||(o.on("SHOW_TOAST",this.showToast.bind(this)),o.on("HIDE_TOAST",this.hideToast.bind(this)),this.isBind=!0)},hide:function(){o.off("SHOW_TOAST"),o.off("HIDE_TOAST"),this.isBind=!1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/playyard/component/toast/_index.js'});require("pages/playyard/component/toast/_index.js");