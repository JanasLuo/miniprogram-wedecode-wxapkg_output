$gwx30_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_11 || [];
function gz$gwx30_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'captchaError'])
Z([3,'captchaSuccess'])
Z([3,'fadae7813ed2b90d59031c524f809095'])
Z([[7],[3,'offline']])
Z([3,'slide'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_11=true;
var x=['./pages/async-packages/common-comps/components/captcha/captcha.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_11_1()
var oVC=_mz(z,'captcha4',['bindError',0,'bindSuccess',1,'captchaId',1,'offline',2,'riskType',3,'useNativeButton',4],[],e,s,gg)
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/captcha/captcha.wxml'] = [$gwx30_XC_11, './pages/async-packages/common-comps/components/captcha/captcha.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/captcha/captcha.wxml'] = $gwx30_XC_11( './pages/async-packages/common-comps/components/captcha/captcha.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/captcha/captcha";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/captcha/captcha.js";define("pages/async-packages/common-comps/components/captcha/captcha.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");Component({data:{offline:!1},methods:{showCaptcha:function(){requirePlugin("captcha4").showCaptcha()},captchaSuccess:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("object"===t(a)){var e=a||{},i=e.detail,c=void 0===i?{}:i;null!=c&&c.is_offline&&this.setData({offline:!0}),this.triggerEvent("captchaSuccess",c)}},captchaError:function(){this.setData({offline:!0}),this.showCaptcha()}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/captcha/captcha.js'});require("pages/async-packages/common-comps/components/captcha/captcha.js");