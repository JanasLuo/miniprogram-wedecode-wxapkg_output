$gwx68_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_55 || [];
function gz$gwx68_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_55=true;
var x=['./waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_55_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.wxml'] = [$gwx68_XC_55, './waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.wxml'];else __wxAppCode__['waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.wxml'] = $gwx68_XC_55( './waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.wxml' );
	;__wxRoute = "waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.js";define("waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),t=e.Page,r=e.wx,a=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),n=a(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),i=a(require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js")),c=require("../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js"),s=require("../../../waimai-mt/utils/mix.js"),o=require("../base.js"),u=r.getStorageSync("ENV")||"prod",f={qa:"http://i.c.waimai.test.sankuai.com",st:"https://i.waimai.st.meituan.com",prod:"https://i.waimai.meituan.com"},p={failMsg:"",errMsg:"",beforeCheckInfo:"",payParam:"",beforeCheckInfosyncMsg:"",params:""},d=function(){r.navigateBack({delta:1})};t(s(o({data:{wm_logintoken:""},needLocation:!1,reload:function(e){var t,r,a,c,s,o;return n.default.async((function(u){for(;;)switch(u.prev=u.next){case 0:return u.prev=0,p.params=JSON.stringify(e),p.payParam=e.pay_param,u.next=5,n.default.awrap(global.mmb.getLoginInfo());case 5:return t=u.sent,this.setData({wm_logintoken:t?t.token:""}),r=JSON.parse(e.wechat_video_upgrade_flag||!1),a=JSON.parse(decodeURIComponent(e.pay_param||"{}")),c=JSON.parse(decodeURIComponent(e.trace_id_sync_param||"{}")),u.next=12,n.default.awrap(this.getTraceId());case 12:if(s=u.sent,o=e.redirect_url,!0!==r){u.next=17;break}return u.next=17,n.default.awrap(this.traceIdSyncParam((0,i.default)({},c,{wechat_trace_id:s})));case 17:return u.next=19,n.default.awrap(this.requestOrderPayment({pay_param:a,redirect_url:o}));case 19:u.next=25;break;case 21:u.prev=21,u.t0=u.catch(0),p.errMsg=u.t0.toString(),this.sendLog(JSON.stringify(p),d);case 25:case"end":return u.stop()}}),null,this,[[0,21]])},getTraceId:function(){return n.default.async((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new c((function(e){try{r.checkBeforeAddOrder({success:function(t){try{p.beforeCheckInfo=JSON.stringify(t)}catch(e){}e(t.data.traceId)},fail:function(t){try{p.beforeCheckInfo=JSON.stringify(t)}catch(e){}e("")}})}catch(t){p.beforeCheckInfo=t.toString(),e("")}})));case 1:case"end":return e.stop()}}))},traceIdSyncParam:function(e){var t,a,s,o=this;return n.default.async((function(d){for(;;)switch(d.prev=d.next){case 0:t=3,a=[],s=function(){return n.default.async((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new c((function(t,n){try{r.request({url:f[u]+"/i/vp/poicoupon/submit_callback_trace_id",data:(0,i.default)({wm_logintoken:o.data.wm_logintoken},e),method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(e){if(0===e.data.code)t();else{try{a.push(JSON.stringify(e))}catch(e){}n()}},fail:function(e){try{a.push(JSON.stringify(e))}catch(e){}n()}})}catch(e){try{a.push(e.toString())}catch(e){}n()}})));case 1:case"end":return t.stop()}}))};case 3:if(!(t>0)){d.next=16;break}return d.prev=4,d.next=7,n.default.awrap(s());case 7:return p.beforeCheckInfosyncMsg=JSON.stringify(a),d.abrupt("return");case 11:d.prev=11,d.t0=d.catch(4),t-=1;case 14:d.next=3;break;case 16:p.beforeCheckInfosyncMsg=JSON.stringify(a),a.length&&this.sendLog(JSON.stringify(p));case 18:case"end":return d.stop()}}),null,this,[[4,11]])},requestOrderPayment:function(e){var t,a,c;return n.default.async((function(n){for(;;)switch(n.prev=n.next){case 0:t=e.pay_param,a=e.redirect_url,c=this;try{r.requestOrderPayment((0,i.default)({},t,{fail:function(e){p.failMsg=JSON.stringify(e),0===(e.errMsg||"").indexOf("requestOrderPayment:fail cancel")?d():c.sendLog(JSON.stringify(p),d)},success:function(e){r.redirectTo({url:"/waimai/pages/web-view/web-view?type=DIRECT&webviewUrl="+a})}}))}catch(e){p.errMsg=e.toString(),this.sendLog(JSON.stringify(p),d)}case 3:case"end":return n.stop()}}),null,this)},sendLog:function(e,t){return n.default.async((function(a){for(;;)switch(a.prev=a.next){case 0:try{r.request({url:f[u]+"/i/vp/poicoupon/log",data:{wm_logintoken:this.data.wm_logintoken,logType:"wxLivePay",context:e},method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(e){t&&t()},fail:function(e){t&&t()}})}catch(e){t&&t()}case 1:case"end":return a.stop()}}),null,this)},onLoad:function(e){this.reload(e)}}),o));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.js'});require("waimai-mt-sub-3/sub_pages/wxpay-for-couponLive/wxpay-for-couponLive.js");