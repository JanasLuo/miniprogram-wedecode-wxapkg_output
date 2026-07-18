$gwx58_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_84 || [];
function gz$gwx58_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-wx-login'])
Z([3,'loginBywxAuthorize'])
Z([3,'getPhoneNumber'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_84=true;
var x=['./packages/async-main/components/account/wx-login-demo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_84_1()
var tIS=_n('view')
var eJS=_n('a')
_rz(z,eJS,'id',0,e,s,gg)
_(tIS,eJS)
var bKS=_mz(z,'b',['bindgetphonenumber',1,'openType',1,'type',2],[],e,s,gg)
_(tIS,bKS)
_(r,tIS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/wx-login-demo/index.wxml'] = [$gwx58_XC_84, './packages/async-main/components/account/wx-login-demo/index.wxml'];else __wxAppCode__['packages/async-main/components/account/wx-login-demo/index.wxml'] = $gwx58_XC_84( './packages/async-main/components/account/wx-login-demo/index.wxml' );
	;__wxRoute = "packages/async-main/components/account/wx-login-demo/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/account/wx-login-demo/index.js";define("packages/async-main/components/account/wx-login-demo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7YnJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"7YnJ":function(e,t,n){n.r(t);var r=n("CgAV");Component({properties:{},data:{},lifetimes:{attached(){},detached(){}},methods:{loginBywxAuthorize(e){Object(r.a)({event:e,context:this})}}})},CgAV:function(e,t,n){var r=n("WRHT");t.a=r.a},WRHT:function(e,t,n){n.d(t,"b",function(){return o});var r=n("z24M");var o=()=>{var e=getApp().getSystemInfoSync();return!Object(r.a)("transactionWeappFlag")&&(!e.environment||"wxwork"!==e.environment||"ios"!==e.platform)};t.a=function(e){void 0===e&&(e={});var t=getCurrentPages();e=Object.assign({selector:"#account-wx-login",context:t.length?t[t.length-1]:null},e);var{context:n}=e;if(!n||!n.selectComponent)throw new Error("context is required");var r=n.selectComponent(e.selector);if(!r)throw new Error("Can not find the selector "+e.selector);e.selectComponent=r,r.wxLogin&&r.wxLogin(e)}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/account/wx-login-demo/index.js'});require("packages/async-main/components/account/wx-login-demo/index.js");