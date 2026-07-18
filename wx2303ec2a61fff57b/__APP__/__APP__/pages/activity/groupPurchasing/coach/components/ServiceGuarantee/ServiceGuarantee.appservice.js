$gwx_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_97 || [];
function gz$gwx_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'height: 970rpx'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([[7],[3,'safeguard']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_97=true;
var x=['./pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_97_1()
var o8Z=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',0,'customStyle',1,'position',1,'show',2],[],e,s,gg)
var l9Z=_v()
_(o8Z,l9Z)
var a0Z=function(eB1,tA1,bC1,gg){
var xE1=_n('oss-image')
_rz(z,xE1,'url',6,eB1,tA1,gg)
_(bC1,xE1)
return bC1
}
l9Z.wxXCkey=4
_2z(z,4,a0Z,e,s,gg,l9Z,'item','index','index')
_(r,o8Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.wxml'] = [$gwx_XC_97, './pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.wxml'];else __wxAppCode__['pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.wxml'] = $gwx_XC_97( './pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.wxml' );
	;__wxRoute = "pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.js";define("pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:Boolean},data:{safeguard:[{title:"平台十年经营保障",icon:"/miniprogram/safeguard-1.png",desc:"作为广州上进青年控股集团有限公司旗下品牌，爱教练于2012年上线，经过10余年的沉淀，爱教练云集了来自全国120座城市的体育私教近万名。"},{title:"24小时服务",icon:"/miniprogram/safeguard-2.png",desc:"专属客服提供课前介绍，课后跟进，24小时服务"},{title:"购课退款无忧",icon:"/miniprogram/safeguard-2.png",desc:"放心购课，随买随退，剩下的课时随时可退，0手续费，4个工作日内即可退款到账"}]},methods:{onClose:function(){this.setData({show:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.js'});require("pages/activity/groupPurchasing/coach/components/ServiceGuarantee/ServiceGuarantee.js");