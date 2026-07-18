$gwx61_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_2 || [];
function gz$gwx61_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_2=true;
var x=['./pages/trainBooking/coupon/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_2_1()
var eN=e_[x[0]].i
_ai(eN,x[1],e_,x[0],1,1)
var bO=_v()
_(r,bO)
var oP=_oz(z,1,e,s,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],2,14)
eN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainBooking/coupon/index.wxml'] = [$gwx61_XC_2, './pages/trainBooking/coupon/index.wxml'];else __wxAppCode__['pages/trainBooking/coupon/index.wxml'] = $gwx61_XC_2( './pages/trainBooking/coupon/index.wxml' );
	;__wxRoute = "pages/trainBooking/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/trainBooking/coupon/index.js";define("pages/trainBooking/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[949],{56392:function(e,t,n){var o=n(32180),a=n(68118),c=n(95308),i=n(57042),l=n(24460),s=n(20597),r=n(21867),u=n(90201),p=n(71515),d=n(50755),f=n(3979),w=n(38717),v=n(22276),g=n(298),m=n(90129),x=n(56884),h=n.n(x),b=function(){},k=h().train,C=function(e){var t=e.selectCoupon,n=void 0===t?{}:t,o=e.couponList,a=void 0===o?[]:o,c=e.disabledCouponList,i=void 0===c?[]:c,l=e.isUpperCase,s=void 0!==l&&l,r=e.isSelectArgent,d=e.isNotSelectPackage,f=void 0!==d&&d,x=e.navigateBack,h=void 0===x?b:x;wx.j("Jww");var C=(0,u.useState)(n),E=(0,m.Z)(C,2),Z=E[0],S=E[1],V=(0,u.useState)(a),A=(0,m.Z)(V,2),P=A[0],j=A[1],L=(0,u.useState)(i),y=(0,m.Z)(L,2),O=y[0],N=y[1];(0,u.useEffect)((function(){wx.j("rtP"),S(n),j(a),N(i)}),[n,a,i]);var T=function(e,t){var o,a,c=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(wx.j("g7F"),t){var i=c.unavailableToast||(f?"您未购买套餐，不可使用该优惠券哦":"此优惠券当前无法使用");w.ZP.showModal({m:i})}else if(r)w.ZP.showModal({m:"紧急代购不可使用优惠券哦"});else{var l=-1===e?{}:P[e];(-1===e||(null===(o=l)||void 0===o?void 0:o.couponCode)!==(null==Z?void 0:Z.couponCode)&&null!==(a=l)&&void 0!==a&&a.ifAvailable)&&(S(l),k.selectCoupon=n,s&&(l=Object.keys(l).length>0?(0,w.Zs)(l,!1):null),h({selectCoupon:l}))}},B=function(e,t){wx.j("Ilm");var n=t?O[e]:P[e];t?(O[e]=(0,g.Z)((0,g.Z)({},n),{},{allowOpen:!n.allowOpen}),N((0,v.Z)(O))):(P[e]=(0,g.Z)((0,g.Z)({},n),{},{allowOpen:!n.allowOpen}),j((0,v.Z)(P)))},q=function(e,t){return wx.j("2DJ"),u.createElement(u.Fragment,null,e.map((function(e,n){return u.createElement(p.View,{key:n,onClick:function(){return T(n,t,e)},class:"coupon-box ".concat(e.ifAvailable?"":"disabled","} \n          ").concat((null==Z?void 0:Z.couponCode)===e.couponCode?"current":"")},u.createElement(p.View,{class:"coupon-bd"},u.createElement(p.View,{class:"coupon-left"},u.createElement(p.View,{class:"coupon-left-txt"},"立减券"),u.createElement(p.View,{class:"coupon-left-price"},e.deductionAmount,u.createElement(p.Text,null,"元"))),u.createElement(p.View,{class:"coupon-right ".concat(e.allowOpen?"open":"")},u.createElement(p.View,{class:"coupon-right-txts"},u.createElement(p.View,{class:"txts-title"},e.couponDisplayName),u.createElement(p.View,{class:"txts-date"},"有效期至",e.couponEndDateStr),u.createElement(p.View,{class:"txts-des",onClick:function(e){wx.j("c7K"),e.stopPropagation(),B(n,t)}},"使用说明")))),u.createElement(p.View,{class:"coupon-info-none ".concat(e.allowOpen?"coupon-info":""),onClick:function(e){wx.j("vkc"),e.stopPropagation(),B(n,t)}},u.createElement(p.View,{class:"remark-box"},e.remark)),e.ifAvailable?u.createElement(p.View,{class:"checkbox check-box-base \n             ".concat((null==Z?void 0:Z.couponCode)===e.couponCode?"active ifont-radio":"")}):null)})))};return u.createElement(u.Fragment,null,u.createElement(p.View,{className:"coupon-page"},u.createElement(p.View,{class:"coupon-no-use-box  ".concat(Z&&Object.keys(Z).length?"":"current"),onClick:function(){return T(-1)}},u.createElement(p.Text,null,"不使用优惠"),u.createElement(p.View,{class:"checkbox check-box-base ".concat(Z&&Object.keys(Z).length?"":"active ifont-radio")})),q(P),(null==O?void 0:O.length)>0?u.createElement(p.View,{class:"coupon-disable-list"},"不可用优惠券"):null,q(O,!0)))},E=function(e){function t(e){var n;return(0,i.Z)(this,t),n=(0,s.Z)(this,t,[e]),wx.j("ApV"),n.pageId=f.Z.grabBooking,n.checkPerformance=!0,n.state={disabledCouponList:[],couponList:[],selectCoupon:{},isUpperCase:!1,isSelectArgent:!1,isNotSelectPackage:!1},n}return(0,r.Z)(t,e),(0,l.Z)(t,[{key:"onLoad",value:function(){var e=(0,c.Z)((0,a.Z)().m((function e(t){var n,o,c,i,l,s,r,u,p,d;return(0,a.Z)().w((function(e){for(;;)switch(e.n){case 0:t.data&&(n=t.data,c=(o=void 0===n?{}:n).selectCoupon,i=o.couponList,l=o.isUpperCase,s=o.isSelectArgent,r=o.isNotSelectPackage,u=i.filter((function(e){return!e.ifAvailable})),i=i.filter((function(e){return e.ifAvailable})),p=i.map((function(e){return(0,w.Zs)(e)})),d=u.map((function(e){return(0,w.Zs)(e)})),this.setState({disabledCouponList:d,couponList:p,selectCoupon:(0,w.Zs)(c),isUpperCase:l,isSelectArgent:s,isNotSelectPackage:r}));case 1:return e.a(2)}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"render",value:function(){var e=this;return wx.j("YIp"),u.createElement(u.Fragment,null,u.createElement(C,{selectCoupon:this.state.selectCoupon,couponList:this.state.couponList,disabledCouponList:this.state.disabledCouponList,isSelectArgent:this.state.isSelectArgent,isNotSelectPackage:this.state.isNotSelectPackage,isUpperCase:this.state.isUpperCase,navigateBack:this.navigateBack.bind(this)}),u.createElement(p.View,{className:"view-check",onAnimationEnd:function(){return e.viewReadyHandle()}}))}}])}(d.Z);Page((0,o.createPageConfig)(E,"pages/trainBooking/coupon/index",{root:{cn:[]}},{navigationBarTitleText:"使用优惠券",navigationStyle:"default",navigationBarBackgroundColor:"#0086F6",navigationBarTextStyle:"white"}||{}))},79181:function(e){e.exports=require("../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../cwx/cwx")},65238:function(e){e.exports=require("../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[2119,2107,1216,8592],(function(){return t=56392,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/trainBooking/coupon/index.js'});require("pages/trainBooking/coupon/index.js");