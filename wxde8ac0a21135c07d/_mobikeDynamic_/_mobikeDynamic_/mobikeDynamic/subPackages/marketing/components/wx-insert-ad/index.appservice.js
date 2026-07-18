$gwx37_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_54 || [];
function gz$gwx37_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWxAdTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_54=true;
var x=['./mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_54_1()
var oR9=_v()
_(r,oR9)
if(_oz(z,0,e,s,gg)){oR9.wxVkey=1
}
oR9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.wxml'] = [$gwx37_XC_54, './mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.wxml'] = $gwx37_XC_54( './mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.js";define("mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,e=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp;function r(t,e){var r,o=Object.keys(t);return Object.getOwnPropertySymbols&&(r=Object.getOwnPropertySymbols(t),e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,r)),o}function o(t){var e,o;for(e=1;e<arguments.length;e++)o=null!=arguments[e]?arguments[e]:{},e%2?r(Object(o),!0).forEach((function(e){n(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):r(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}));return t}function n(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}var i,s=require("../../../../utils/main"),a=require("../../utils/main");require("../../../../app"),i=e(),(0,s.MComponent)({data:{showWxAdTag:!1},properties:{adObj:{type:Object,value:{},observer:function(t){this.fetchWXInsertAd(t)}},source:{type:String,value:""},bizType:String},wxInsertAd:null,methods:{fetchWXInsertAd:function(e){var r,n=this,d=this;e.slotId&&(r={position:this.properties.source,adUnitId:e.slotId},t.createInterstitialAd?(this.wxInsertAd&&(this.wxInsertAd.offLoad(),this.wxInsertAd.offError(),this.wxInsertAd.offClose(),this.wxInsertAd=null),this.wxInsertAd=t.createInterstitialAd({adUnitId:e.slotId}),this.wxInsertAd&&this.wxInsertAd.onLoad((function(){n.raptorWXInsertAd("onload",r)})),this.wxInsertAd&&this.wxInsertAd.onError((function(){n.raptorWXInsertAd("onerror",r)})),this.wxInsertAd&&this.wxInsertAd.onClose((function(){n.closeWxAdTag(),n.raptorWXInsertAd("onclose",r)})),this.wxInsertAd&&this.wxInsertAd.show().then((function(){n.setData({showWxAdTag:!0}),setTimeout((function(){d.closeWxAdTag()}),(0,s.getHornParams)("wxInsertAdTagCloseTimer")||5e3),setTimeout((function(){var t,o,d;n.data.showWxAdTag&&(n.raptorWXInsertAd("show_success",r),s.lx.moduleView("b_mobaidanche_ORDER_PAGE_POPWINDOW_mv",{entity_status:1,material_id:e.id,orderid:null==i||null===(t=i.globalData.orderInfo)||void 0===t?void 0:t.orderId,action_type:"OPEN_PAGE",entity_type:"POP_WINDOW",material_source:e.source||""},{cid:null==i||null===(o=i.globalData)||void 0===o||null===(d=o.orderInfo)||void 0===d?void 0:d.cid}),a.ticker.order.mxTrackingLog("MV","b_mobaidanche_291fx9rb_mv",{biz_type:n.properties.bizType,material_id:e.id||"",material_source:e.source||"",tips_type:"normal"}))}),1e3)})).catch((function(t){n.raptorWXInsertAd("show_error",o(o({},t),r))}))):this.raptorWXInsertAd("not_support",r))},raptorWXInsertAd:function(t,e){(0,s.owlCustomReport)("wx_interstitial_ad_".concat(t),e||{})},closeWxAdTag:function(){this.setData({showWxAdTag:!1})}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.js'});require("mobikeDynamic/subPackages/marketing/components/wx-insert-ad/index.js");