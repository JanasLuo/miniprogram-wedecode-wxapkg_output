$gwx9_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_20 || [];
function gz$gwx9_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'haveCoupons']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_20=true;
var x=['./car-package/components/take-taxi-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_20_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
}
fGF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/components/take-taxi-coupon/index.wxml'] = [$gwx9_XC_20, './car-package/components/take-taxi-coupon/index.wxml'];else __wxAppCode__['car-package/components/take-taxi-coupon/index.wxml'] = $gwx9_XC_20( './car-package/components/take-taxi-coupon/index.wxml' );
	;__wxRoute = "car-package/components/take-taxi-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/components/take-taxi-coupon/index.js";define("car-package/components/take-taxi-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../service/getDaCar.js");Component({properties:{pageName:{type:Number,value:"series"},seriesId:{type:Number,optionalTypes:[String]},specId:{type:Number,value:0},cityId:{type:Number,optionalTypes:[String],observer:function(e){e&&this.queryTaxiCouponsNum()}},linkId:{type:String,value:""}},data:{haveCoupons:!1,coupon:null},methods:{queryTaxiCouponsNum:function(){var o=this;return n(e().mark((function n(){var a,u,p,s,i,c,l,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=o.data,u=a.cityId,p=a.seriesId,s=a.specId,i=a.linkId,e.prev=1,e.next=4,(0,r.onGetTaxiTicket)(p,u);case 4:if(c=e.sent,l={linkid:i,typeid:0,seriesid:p,specid:s},c){e.next=9;break}return o.setData({coupon:null,haveCoupons:!1}),e.abrupt("return");case 9:v=c.coupons,getApp().AH_STAT.Event.stat("evt","show","auto_mini_qp_show",t(t({},l),{},{couponType:4===v[0].couponType?"打车券":"到店礼"})),o.setData({coupon:v[0],haveCoupons:!0}),o.triggerEvent("haveCoupons",v[0]),e.next=20;break;case 15:e.prev=15,e.t0=e.catch(1),console.error(e.t0),o.triggerEvent("haveCoupons",!1),o.setData({haveCoupons:!1});case 20:case"end":return e.stop()}}),n,null,[[1,15]])})))()},onTapCoupon:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://etravel-h5.autohome.com.cn/#/couponList?type=xiaochengxu"))})}}});
},{isPage:false,isComponent:true,currentFile:'car-package/components/take-taxi-coupon/index.js'});require("car-package/components/take-taxi-coupon/index.js");