$gwx68_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_21 || [];
function gz$gwx68_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_21=true;
var x=['./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_21_1()
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
}
bCF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.wxml'] = [$gwx68_XC_21, './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.wxml'];else __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.wxml'] = $gwx68_XC_21( './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.wxml' );
	;__wxRoute = "waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.js";define("waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,i=e.wx;require("../../../../runtime.js"),require("../../../../npm/@wmfe/brandy-subpackage-sdk/dist/index.js"),require("../../../../constants/errorModel.js"),require("../../../../utils/report/getErrorData.js"),require("../../../../utils/report/owl.js"),require("../../../../bridges/getEnv.js"),require("../../../../utils/lx.js"),require("../../../../utils/getSystemInfo.js"),require("../../../../bridges/system/getSystemInfoSync.js"),require("../../../../utils/report/createHandleErrors.js"),require("../../utils.js"),function(){var e={id:137,ids:[137]};e.modules={302:function(){},304:function(){},301:function(e,r,n){n.r(r);var s=n(266);t({properties:{coupon:{type:Object,value:{}},top:{type:Number,value:0}},data:{showTips:!1,refundedText:"",timeOutCloseTip:null},lifetimes:{attached:function(){this.setTipShow(this.data.coupon)},detached:function(){this.clearTimer()}},methods:{datetimeFull:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=new Date(new Date(new Date(e).toLocaleDateString()).getTime()+(t?86399999:0));return i.getFullYear()+"/"+(i.getMonth()+1<10?"0"+(i.getMonth()+1):i.getMonth()+1)+"/"+(i.getDate()<10?"0"+i.getDate():i.getDate())+" "+i.getHours()+":"+i.getMinutes()+":"+i.getSeconds()},setTipShow:function(e){var t=this,r=e||{},n=r.coupon_view_id,s=r.extend_info||{};"string"==typeof s&&(s=JSON.parse(s||"{}"));var o=this.showCouponBackTip(s)||{},u=o.refunded_text,a=o.refunded_timestamp,d=n+a;u&&i.getStorage({key:d,success:function(e){e&&e.data||t.ShowTip(u,d,a)},fail:function(){t.ShowTip(u,d,a)}})},ShowTip:function(e,t,r){this.setData({showTips:!0,refundedText:e}),this.closeTips(),i.setStorage({key:t,data:r})},showCouponBackTip:function(e){var t=e||{},i=t.refunded_text,r=void 0===i?"":i,n=t.refunded_timestamp,o=void 0===n?"":n;if(!o||!r)return{};var u=1e3*+o,a=(0,s.formatTime)((new Date).getTime(),"yyyy-MM-dd"),d=this.datetimeFull(a,!0),p=new Date(d).getTime(),c=this.datetimeFull(a,!1),m=new Date(c).getTime();return p<u||u<m?{}:{refunded_text:r,refunded_timestamp:o}},closeTips:function(){var e=this;this.data.timeOutCloseTip=setTimeout((function(){e.setData({showTips:!1})}),4e3)},clearTimer:function(){this.data.timeOutCloseTip&&clearTimeout(this.data.timeOutCloseTip)}},observers:{coupon:function(e){this.setTipShow(e)}}})},303:function(e){e.exports={component:!0}}};var r=require("../../../../runtime.js");r.C(e);var n=function(e){return r(r.s=e)};r.X(0,[40,31,179,180,1,174,162,15,178,147],(function(){return n(301),n(302),n(303),n(304)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.js'});require("waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/components/redpacket-title-tips/index.js");