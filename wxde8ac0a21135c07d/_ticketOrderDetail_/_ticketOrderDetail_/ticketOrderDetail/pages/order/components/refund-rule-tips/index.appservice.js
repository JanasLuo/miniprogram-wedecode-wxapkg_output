$gwx79_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_120 || [];
function gz$gwx79_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'refundRuleNotice']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_120=true;
var x=['./ticketOrderDetail/pages/order/components/refund-rule-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_120_1()
var hQ7=_v()
_(r,hQ7)
if(_oz(z,0,e,s,gg)){hQ7.wxVkey=1
}
hQ7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/refund-rule-tips/index.wxml'] = [$gwx79_XC_120, './ticketOrderDetail/pages/order/components/refund-rule-tips/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/refund-rule-tips/index.wxml'] = $gwx79_XC_120( './ticketOrderDetail/pages/order/components/refund-rule-tips/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/refund-rule-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/refund-rule-tips/index.js";define("ticketOrderDetail/pages/order/components/refund-rule-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=u(require("../../../../common/utils/event-bus")),t=u(require("../../../../common/utils/event-types")),a=u(require("../../data-center/index")),d=u(require("../../mge"));function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{isBigFont:{type:Boolean,value:!1},dataFetching:{type:Boolean,default:!1,observer:function(e){e||this.initData()}}},data:{refundRuleNotice:""},observers:{refundRuleNotice:function(e){e&&this.reportRefundRuleMv()}},attached:function(){var a=this;e.default.$on(t.default.Order.HIDDEN_RED_DOT,(function(){a.setData({showRedDot:!1})})),e.default.$on(t.default.Order.UPDATE_DEAL_TAGS,(function(){a.initData()}))},methods:{initData:function(){var e=a.default.Data,t=e.currentDealId,d=e.dealInfos,u=((void 0===d?{}:d)[t]||{}).refundRuleNotice;this.setData({refundRuleNotice:u})},clickNotes:function(){this.setData({showRedDot:!1});var d=a.default.Data,u=d.currentDealId,o=void 0===u?"":u,i=d.poiId,n=void 0===i?"":i,l=d.stid,r=void 0===l?"":l,f=(d.dealInfos[o]||{}).weakNotes,s=void 0===f?[]:f;s&&s.length&&e.default.$emit(t.default.Order.SHOW_PURCHASE_NOTES,o,n,r)},reportRefundRuleMv:function(){var e,t;d.default.MV("b_travel_zttq3f1k_mv",{deal_id:null===a.default||void 0===a.default||null===(e=a.default.Data)||void 0===e?void 0:e.currentDealId,select_date:null===a.default||void 0===a.default||null===(t=a.default.Data)||void 0===t?void 0:t.travelDate})}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/refund-rule-tips/index.js'});require("ticketOrderDetail/pages/order/components/refund-rule-tips/index.js");