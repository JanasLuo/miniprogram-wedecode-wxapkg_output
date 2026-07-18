$gwx9_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_10 || [];
function gz$gwx9_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[10],[[7],[3,'data']]],[[10],[[7],[3,'item']]]],[[8],'size',[[7],[3,'size']]]],[[8],'userId',[[7],[3,'userId']]]])
Z([[2,'?:'],[[2,'>'],[[7],[3,'size']],[1,1]],[1,'more'],[1,'one']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_10=true;
var x=['./finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml','one-template.wxml','more-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_10_1()
var cGC=e_[x[0]].i
_ai(cGC,x[1],e_,x[0],1,1)
_ai(cGC,x[2],e_,x[0],1,35)
var oHC=_v()
_(r,oHC)
var lIC=_oz(z,1,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],1,82)
cGC.pop()
cGC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'] = [$gwx9_XC_10, './finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'];else __wxAppCode__['finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'] = $gwx9_XC_10( './finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/platform-coupon/platform-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/platform-coupon/platform-coupon.js";define("finance-ext/pages/result/components/platform-coupon/platform-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../common/appId.js").MT_LIFE_APPID;Component({properties:{size:Number,userId:String,item:{type:Object,observer:function(o){o&&this.parse(o)}}},data:{data:{totalAmount:0,totalAmountText:"",platformType:"",platformTypeText:"",platformActionText:"",couponSize:0,logo:"",couponNumDescription:"",code:"",miniProgarmData:{},couponPackInfo:{},couponId:"",ext:{},isTurnToOuter:!1}},methods:{parse:function(t){var e=t.directAssign,n=t.assignType,p=t.platformType,a=t.platformCouponInfoList,i=void 0===a?[]:a,r=t.platformCouponPackInfo,u=void 0===r?{}:r,m=t.maxDiscountAmount,c=t.code,s=(t.ext,t.miniJumpInfo),f={platformType:p,platformTypeText:u.couponPackName||"",platformActionText:u.clickButtonName||"",totalAmount:m,totalAmountText:u.discountDiscription,couponNumDescription:u.couponNumDescription,couponSize:1===e&&i?i.length:0,code:c,isTurnToOuter:!!s&&s.appId!==o,miniProgarmData:{appId:s&&s.appId,path:s&&s.jumpUrl,extraData:{fromMTApp:1,from:"zcm.qrpay"}},couponPackInfo:{platformType:p,assignType:n},couponId:1===i.length?i[0].userCouponId:""};this.setData({data:f})},getMobileLoginInfo:function(o){var t=o.detail||{};this.triggerEvent("getPhoneNumEvent",t)}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/platform-coupon/platform-coupon.js'});require("finance-ext/pages/result/components/platform-coupon/platform-coupon.js");