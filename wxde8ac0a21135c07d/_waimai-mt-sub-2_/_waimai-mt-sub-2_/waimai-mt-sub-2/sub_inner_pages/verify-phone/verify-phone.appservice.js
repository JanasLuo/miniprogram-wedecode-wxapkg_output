$gwx67_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_124 || [];
function gz$gwx67_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'page-root'])
Z([[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'wm_verify_user_type']],[1,3]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'verifyPhoneData']],[3,'contact_phone_verifycode_switch_for_order']],[1,1]],[[7],[3,'verifyPhoneContactShow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_124=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_124_1()
var aVCC=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var tWCC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,aVCC,gg);
var eXCC=_v()
_(aVCC,eXCC)
if(_oz(z,2,e,s,gg)){eXCC.wxVkey=1
var bYCC=_v()
_(eXCC,bYCC)
if(_oz(z,3,e,s,gg)){bYCC.wxVkey=1
}
bYCC.wxXCkey=1
}
eXCC.wxXCkey=1
tWCC.pop()
_(r,aVCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'] = [$gwx67_XC_124, './waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml'] = $gwx67_XC_124( './waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.js";define("waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),t=e.wx,n=e.getApp,a=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),i=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),r=require("../../../waimai-mt/api/index.js"),o=r.previewRiskCheckResendCode,s=r.orderValidate,h=(require("../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js"),require("../../../waimai-mt/utils/mix.js")),c=require("../../../waimai-mt/pages/base.js"),u=require("../../../waimai-mt/weapp-redux/index.js").connect,d={data:{verifyPhoneCode:"",verifyPhoneSeconds:60,verifyPhoneCallSeconds:0,verifyPhoneContactShow:!1,verifyPhoneInputFocus:!1,verifyPhoneData:{bind_phone:"",customer_service_time:"",wm_verify_user_type:3,feedback_call:"",contact_phone_verifycode_switch_for_order:1,contact_phone_verifycode:"",order_token:""}},verifyTo:null,verityPhoneClean:function(){this.clearTimeout(this.verifyTo)},onClickVerifyPhoneClear:function(){this.setData({verifyPhoneCode:"",verifyPhoneInputFocus:!0})},onInputVerifyPhoneCode:function(e){var t=e.detail.value;this.setData({verifyPhoneCode:t})},onClickVerifyPhoneSend:function(e){var t=e.currentTarget.dataset.sendtype;this.verifyPhoneSend(parseInt(t,10)||1)},verifyPhoneSend:function(e){var t,n,i,r,s,h,c;return a.default.async((function(u){for(;;)switch(u.prev=u.next){case 0:return this.loading(!0),u.prev=1,t=this.data.verifyPhoneData,n=t.bind_phone,i=t.wm_verify_user_type,r=2===(e||i)?2:1,s=this.store.getState(),h=s.purchase.token,u.next=8,a.default.awrap(o({phone:n,order_token:h,wm_verify_user_type:i,send_code_type:r}));case 8:this.startCountdown(),this.setData({verifyPhoneInputFocus:!0}),u.next=16;break;case 12:u.prev=12,u.t0=u.catch(1),c=u.t0.message,this.alert({message:c});case 16:this.loading(!1);case 17:case"end":return u.stop()}}),null,this,[[1,12]])},onClickVerifyPhoneCheck:function(){var e,i,r,o,h,c;return a.default.async((function(u){for(;;)switch(u.prev=u.next){case 0:return this.loading(!0),u.prev=1,e=this.data,i=e.verifyPhoneData.bind_phone,r=e.verifyPhoneCode,o=this.store.getState(),h=o.purchase.token,u.next=6,a.default.awrap(s({phone:i,token:h,verify_code:r}));case 6:n().orderValidated=!0,t.navigateBack(),u.next=15;break;case 10:u.prev=10,u.t0=u.catch(1),c=u.t0.message,this.alert({message:c}),this.loading(!1);case 15:case"end":return u.stop()}}),null,this,[[1,10]])},onClickVerifyPhoneContact:function(){t.makePhoneCall({phoneNumber:this.data.verifyPhoneData.contact_phone_verifycode})},onClickVerifyPhoneCall:function(e){var t,n,i,r,s,h,c,u;return a.default.async((function(d){for(;;)switch(d.prev=d.next){case 0:return t=e.currentTarget.dataset.sendtype,this.setData({verifyPhoneInputFocus:!0,verifyPhoneContactShow:!0}),n=parseInt(t,10)||2,this.loading(!0),d.prev=4,i=this.data.verifyPhoneData,r=i.bind_phone,s=i.wm_verify_user_type,h=this.store.getState(),c=h.purchase.token,d.next=9,a.default.awrap(o({phone:r,order_token:c,wm_verify_user_type:s,send_code_type:n}));case 9:this.startCountdownCall(),d.next=16;break;case 12:d.prev=12,d.t0=d.catch(4),u=d.t0.message,this.alert({message:u});case 16:this.loading(!1);case 17:case"end":return d.stop()}}),null,this,[[4,12]])},countdownFn:null,countdownFnAlt:null,timerStarted:!1,timerStart:function(){var e=this;this.timerStarted||(this.timerStarted=!0,this.verifyTo=this.setTimeout((function t(){var n=e.countdownFn,a=e.countdownFnAlt;n&&n.call(e),a&&a.call(e),n||a?e.verifyTo=e.setTimeout(t,1e3):e.timerStarted=!1}),1e3))},startCountdown:function(){var e=this,t=60;this.countdownFn=function(){t-=1,e.setData({verifyPhoneSeconds:t}),t<1&&(e.countdownFn=null)};var n={verifyPhoneInputFocus:!0};this.data.verifyPhoneSeconds!==t&&(n.verifyPhoneSeconds=t),this.setData(n),this.timerStart()},startCountdownCall:function(){var e=this,t=60;this.countdownFnAlt=function(){t-=1,e.setData({verifyPhoneCallSeconds:t}),t<1&&(e.countdownFnAlt=null)};var n={verifyPhoneInputFocus:!0};this.data.verifyPhoneCallSeconds!==t&&(n.verifyPhoneCallSeconds=t),this.setData(n),this.timerStart()},onLoad:function(){var e=n();e.orderValidated=!1;var a=e.verifyPhoneData;a?(this.verityPhoneClean(),this.setData({verifyPhoneData:a}),this.startCountdown(),this.loading(!1)):this.alert({message:"啊哦, 出错了, 请返回",ok:function(){t.navigateBack()}})},onUnload:function(){this.verityPhoneClean()}};(0,i.page)(h(d,c,u()));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.js'});require("waimai-mt-sub-2/sub_inner_pages/verify-phone/verify-phone.js");