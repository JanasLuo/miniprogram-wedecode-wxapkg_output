$gwx58_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_79 || [];
function gz$gwx58_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleAgreementChange'])
Z([3,'agreement__check'])
Z([3,'14px'])
Z([3,'agreement__check-label'])
Z([[7],[3,'isProtocolAgreed']])
Z([[7],[3,'protocols']])
Z([3,'name'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'protocols']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_79=true;
var x=['./packages/async-main/components/account/protocol-field/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_79_1()
var aPR=_mz(z,'a',['bind:change',0,'customClass',1,'iconSize',1,'labelClass',2,'value',3],[],e,s,gg)
var tQR=_v()
_(aPR,tQR)
var eRR=function(oTR,bSR,xUR,gg){
var fWR=_v()
_(xUR,fWR)
if(_oz(z,7,oTR,bSR,gg)){fWR.wxVkey=1
}
fWR.wxXCkey=1
return xUR
}
tQR.wxXCkey=2
_2z(z,5,eRR,e,s,gg,tQR,'item','index','name')
_(r,aPR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/protocol-field/index.wxml'] = [$gwx58_XC_79, './packages/async-main/components/account/protocol-field/index.wxml'];else __wxAppCode__['packages/async-main/components/account/protocol-field/index.wxml'] = $gwx58_XC_79( './packages/async-main/components/account/protocol-field/index.wxml' );
	;__wxRoute = "packages/async-main/components/account/protocol-field/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/account/protocol-field/index.js";define("packages/async-main/components/account/protocol-field/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vYCP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vYCP:function(e,t,o){o.r(t);var r=o("GFa9"),a=o("u8kV"),{resolveProtocol:s}=getApp();Object(a.b)({properties:{},data:{isProtocolAgreed:!1,protocols:[]},attached(){this.getProtocol()},methods:{getProtocol(){s().then(e=>{var{getProtocolData:t}=e;t().then(e=>{var{protocolData:t=[]}=e;this.setYZData({protocols:t.map(e=>({name:e.agreementTplName,url:e.url}))})})})},handleAgreementChange(e){this.setYZData({isProtocolAgreed:!!e.detail}),this.triggerEvent("agreementChange",!!e.detail)},readProtocol(e){var{protocol:t}=e.target.dataset||{};if(t){var o=encodeURIComponent(t.url);r.a.navigate({url:"/pages/common/webview-page/index?src="+o,fail:()=>{wx.showToast({icon:"none",title:"打开《"+t.name+"》失败"})}})}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/account/protocol-field/index.js'});require("packages/async-main/components/account/protocol-field/index.js");