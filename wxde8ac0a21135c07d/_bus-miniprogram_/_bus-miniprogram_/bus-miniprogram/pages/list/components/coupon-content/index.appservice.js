$gwx72_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_41 || [];
function gz$gwx72_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-image'])
Z([3,'https://p0.meituan.net/travelcube/6ec9b0da17e15729df437144945fd610147151.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_41=true;
var x=['./bus-miniprogram/pages/list/components/coupon-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_41_1()
var cUQ=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,cUQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/coupon-content/index.wxml'] = [$gwx72_XC_41, './bus-miniprogram/pages/list/components/coupon-content/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/coupon-content/index.wxml'] = $gwx72_XC_41( './bus-miniprogram/pages/list/components/coupon-content/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/coupon-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/coupon-content/index.js";define("bus-miniprogram/pages/list/components/coupon-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../utils/util"),e=0;Component({properties:{couponInfo:{type:Object,value:null,observer:function(){this.initCouponInfo()}}},data:{countDownTime:["00","00","00"],timeUnit:["时","分","秒"]},methods:{receiveCoupon:function(){this.triggerEvent("receiveCoupon","receive"),clearInterval(e),e=null},initCouponInfo:function(){var t=this,n=this.data.couponInfo&&this.data.couponInfo.endTime||0,o=(new Date).getTime();n-o>0?(e&&clearInterval(e),e=setInterval((function(){t.showLeftTimer(n)}),1e3)):this.setData({countDownTime:["00","00","00"]})},showLeftTimer:function(t){var n=this.getVoucherPopTimeInfo(t);return n?this.setData({countDownTime:n}):(this.setData({countDownTime:["00","00","00"]}),clearInterval(e),e=null),null},getVoucherPopTimeInfo:function(e){var n=(0,t.getLeftTimer)(e);if(n){var o=n.days,i=n.hours,a=n.minutes,r=n.seconds;if(o&&o>0)return["".concat((0,t.formatTimeDisplay)(24*o+i)),"".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(i&&i>0)return["".concat((0,t.formatTimeDisplay)(i)),"".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(a&&a>0)return["00","".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(r&&r>0)return["00","00","".concat((0,t.formatTimeDisplay)(r))]}return null}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/coupon-content/index.js'});require("bus-miniprogram/pages/list/components/coupon-content/index.js");