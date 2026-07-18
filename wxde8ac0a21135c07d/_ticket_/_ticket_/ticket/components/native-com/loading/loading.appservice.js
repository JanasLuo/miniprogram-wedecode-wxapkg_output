$gwx78_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_33 || [];
function gz$gwx78_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_33=true;
var x=['./ticket/components/native-com/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/loading/loading.wxml'] = [$gwx78_XC_33, './ticket/components/native-com/loading/loading.wxml'];else __wxAppCode__['ticket/components/native-com/loading/loading.wxml'] = $gwx78_XC_33( './ticket/components/native-com/loading/loading.wxml' );
	;__wxRoute = "ticket/components/native-com/loading/loading";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/loading/loading.js";define("ticket/components/native-com/loading/loading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{innerText:{type:String,value:"default value"}},data:{imgsrc:'data:image/svg+xml;utf8,<svg class="icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs></defs><path d="M476.16 102.4h71.68v204.8h-71.68V102.4z" fill="#E9E9E9"/><path d="M685.76 139.36l62.077 35.84-102.4 177.362-62.076-35.84 102.4-177.362z" fill="#989697"/><path d="M848.8 276.168l35.84 62.077-177.362 102.4-35.84-62.077 177.362-102.4z" fill="#9B999A"/><path d="M921.6 476.16v71.68H716.8v-71.68h204.8z" fill="#A3A1A2"/><path d="M884.64 685.764L848.8 747.84l-177.362-102.4 35.84-62.076 177.362 102.4z" fill="#ABA9AA"/><path d="M747.853 848.8l-62.077 35.84-102.4-177.362 62.077-35.84 102.4 177.362z" fill="#B2B2B2"/><path d="M547.84 921.6h-71.68V716.8h71.68v204.8z" fill="#BAB8B9"/><path d="M338.224 884.64l-62.077-35.84 102.4-177.362 62.077 35.84-102.4 177.362z" fill="#C2C0C1"/><path d="M175.2 747.84l-35.84-62.076 177.362-102.4 35.84 62.077L175.2 747.84z" fill="#CBCBCB"/><path d="M102.4 547.84v-71.68h204.8v71.68H102.4z" fill="#D2D2D2"/><path d="M139.36 338.245l35.84-62.077 177.362 102.4-35.84 62.077-177.362-102.4z" fill="#DADADA"/><path d="M276.163 175.2l62.076-35.84 102.4 177.362-62.077 35.84-102.4-177.362z" fill="#E2E2E2"/></svg>'},methods:{customMethod:function(){}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/loading/loading.js'});require("ticket/components/native-com/loading/loading.js");