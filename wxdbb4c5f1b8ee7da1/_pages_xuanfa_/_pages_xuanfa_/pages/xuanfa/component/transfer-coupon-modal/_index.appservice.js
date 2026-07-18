$gwx42_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_39 || [];
function gz$gwx42_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_39=true;
var x=['./pages/xuanfa/component/transfer-coupon-modal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_39_1()
var tGU=_v()
_(r,tGU)
if(_oz(z,0,e,s,gg)){tGU.wxVkey=1
}
tGU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/transfer-coupon-modal/_index.wxml'] = [$gwx42_XC_39, './pages/xuanfa/component/transfer-coupon-modal/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/transfer-coupon-modal/_index.wxml'] = $gwx42_XC_39( './pages/xuanfa/component/transfer-coupon-modal/_index.wxml' );
	;__wxRoute = "pages/xuanfa/component/transfer-coupon-modal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/component/transfer-coupon-modal/_index.js";define("pages/xuanfa/component/transfer-coupon-modal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=Object.assign||function(o){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(o[a]=n[a])}return o},t=require("../../constant/_image"),n=require("../../_cloud-cinema");getApp().MovieComponent({data:{closeIcon:t.closeIcon,isShow:!1,chiefBonusManualTopTxt:"“立即转赠红包”无需手动分享，系统自动将未领取的观影红包",chiefBonusManualTopBoldTxt:"全部转化为满座包场红包全平台投放。",chiefBonusManualTxt:"1、满座包场红包有效期5分钟，若用户领取后未在5分钟内使用，系统将自动回收，并进行二次投放，直至红包使用，全部助力票房增长。\n2、转赠生效后，无法使用分享发券功能。"},methods:{showModal:function(t,n){this.stats("view","b_moviepro_pprho679_mv",{order_id:t}),this.setData(o({isShow:!0,orderId:t},n))},onCancelBonusClick:function(){this.stats("b_moviepro_r5zkvka1_mc"),this.closeModal()},onManualConversionClick:function(){var o=this,t=this.data.orderId;this.stats("b_moviepro_4z22b9t2_mc",{order_id:t}),(0,n.manualConversion)(t).then((function(n){var a=n||{},s=a.success,e=a.data,i=a.errMsg,r=e||{},c=r.manualStatus,u=r.manualMsg,l=void 0===u?"":u;s&&c?(o.toast(l),o.triggerEvent("onManualConversion",{orderId:t}),o.closeModal()):o.toast(i||"红包转赠失败，请稍后再试")})).catch((function(t){o.toast("红包转赠失败，请稍后再试")}))},closeModal:function(){this.setData({isShow:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/xuanfa/component/transfer-coupon-modal/_index.js'});require("pages/xuanfa/component/transfer-coupon-modal/_index.js");