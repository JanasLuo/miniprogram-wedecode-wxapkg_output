$gwx62_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_1 || [];
function gz$gwx62_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'logo'])
Z([3,'aspectFit'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/login-brand.694821.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_1=true;
var x=['./maicai-sub-1/pages/login/index.wxml','../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_1_1()
var oV=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cW=_mz(z,'image',['class',0,'mode',1,'src',1],[],e,s,gg)
_(r,cW)
oV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/pages/login/index.wxml'] = [$gwx62_XC_1, './maicai-sub-1/pages/login/index.wxml'];else __wxAppCode__['maicai-sub-1/pages/login/index.wxml'] = $gwx62_XC_1( './maicai-sub-1/pages/login/index.wxml' );
	;__wxRoute = "maicai-sub-1/pages/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/pages/login/index.js";define("maicai-sub-1/pages/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../maicai/mt-app-adaptor").getApp,i=require("../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default,a=i(require("../../../maicai/npm/@babel/runtime/regenerator/index")),t=i(require("../../../maicai/npm/@babel/runtime/helpers/asyncToGenerator")),n=i(require("../../../maicai/pages/base")),r=i(require("../../../maicai/eventbus/index")),o=require("../../../maicai/eventbus/contants"),s=require("../../../maicai/utils/logger"),u=require("../../../maicai/utils/wx-api"),l=e();(0,n.default)({data:{loginState:"pending"},onLoad:function(){this.setData({loginState:"pending"}),this.loginBackBindThis=this.loginBack.bind(this),r.default.on(o.RETURN_FROM_LOGIN,this.loginBackBindThis),this.toLogin()},onUnload:function(){r.default.off(o.RETURN_FROM_LOGIN,this.loginBackBindThis)},loginBack:function(){this.setData({loginState:"back"})},toLogin:function(){var e=this;return(0,t.default)(a.default.mark((function i(){return a.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,i.next=3,l.$login.login();case 3:i.sent?(e.setData({loginState:"success"}),u.navigateBack()):e.setData({loginState:"fail"}),i.next=11;break;case 7:i.prev=7,i.t0=i.catch(0),s.log.error("[pages-login-index error]",i.t0),e.setData({loginState:"fail"});case 11:case"end":return i.stop()}}),i,null,[[0,7]])})))()}});
},{isPage:true,isComponent:true,currentFile:'maicai-sub-1/pages/login/index.js'});require("maicai-sub-1/pages/login/index.js");