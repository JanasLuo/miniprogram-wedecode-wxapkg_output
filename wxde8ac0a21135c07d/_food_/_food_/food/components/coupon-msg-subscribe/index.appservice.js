$gwx53_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_1 || [];
function gz$gwx53_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_1=true;
var x=['./food/components/coupon-msg-subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_1_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/coupon-msg-subscribe/index.wxml'] = [$gwx53_XC_1, './food/components/coupon-msg-subscribe/index.wxml'];else __wxAppCode__['food/components/coupon-msg-subscribe/index.wxml'] = $gwx53_XC_1( './food/components/coupon-msg-subscribe/index.wxml' );
	;__wxRoute = "food/components/coupon-msg-subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/components/coupon-msg-subscribe/index.js";define("food/components/coupon-msg-subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../common/index.js"),i=require("../../fw/core/index.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),o=(require("../../../npm/regenerator-runtime/runtime.js"),{maidan:"https://p0.meituan.net/travelcube/918c675314cb3ee1927d51fc4bd9d1ce81663.png",tuangou:"https://p1.meituan.net/travelcube/0e3924e73b47a0732b1c54962e1cc14e83908.png"}),r=["b5mF8yXKlrtGqzfZSdhjwQ96FYsdhbSkGwE-UTG1gHs","L-qa5yx4N4ULyrwVind1UsciTP1FBFh5uQ34nrvQtBc","Pqq8la1xK-EpMwxKMCaghDBq9eKPhznPvoaxGj37WCs"],s={maidan:{modalView:"b_meishi_q6xwd4km_mv",buttonClick:"b_meishi_qn7x3no5_mc",msgSubscribe:{view:"b_meishi_tpiznmqj_mv",click:"b_meishi_tpiznmqj_mc"}},tuangou:{modalView:"b_meishi_q6xwd4km_mv",buttonClick:"b_meishi_qn7x3no5_mc",msgSubscribe:{view:"b_meishi_tpiznmqj_mv",click:"b_meishi_tpiznmqj_mc"}}},a="view",c="click",u=getApp();(0,i.MsComponent)({properties:{visible:{type:Boolean,value:!1,observer:"handleView"},couponValue:{type:String},couponThreshold:{type:String},couponName:{type:String},couponDescription:{type:String},couponValidPeriod:{type:String},okBtnBackgroundImage:{type:String},okBtnText:{type:String},type:{type:String,value:"maidan",observer:"handleTypeChange"}},data:{backgroundImage:o.maidan,lxConfig:null},methods:{handleTypeChange:function(e){console.log("[meishi][handleTypeChange]",{newType:e,data:this.data,props:this.props||this.properties});var t=o[e]||o.maidan,i=s[e]||s.maidan;this.setData({backgroundImage:t,lxConfig:i})},postSubscribeMsg:function(i){var n,o=this;return e().async((function(r){for(;;)switch(r.prev=r.next){case 0:if(r.prev=0,r.t0=(u.globalData||{}).token,r.t0){r.next=9;break}return r.next=5,e().awrap(u.getAuthInfo());case 5:if(r.t1=r.sent,r.t1){r.next=8;break}r.t1={};case 8:r.t0=r.t1.token;case 9:if(!(n=r.t0)){r.next=13;break}return r.next=13,e().awrap(t.commonUtil.request({url:"https://apimeishi.meituan.com/report/api/poi/templateAuthV2",data:JSON.stringify(i),header:{token:n},method:"post",type:"json"}).then((function(e){console.log("====授权弹窗请求成功",e)})).catch((function(e){o.$_fw.errorReport("[到餐]支付后发券弹窗消息订阅授权回调接口出错",e)})));case 13:r.next=18;break;case 15:r.prev=15,r.t2=r.catch(0),o.$_fw.errorReport("[到餐]支付后发券弹窗消息订阅授权回调请求出错",r.t2);case 18:case"end":return r.stop()}}),null,null,[[0,15]],Promise)},isAllowMsgSubscribe:function(e){if(Array.isArray(e))return e.some((function(e){return e&&e.auth}))},triggerSubscribeMsg:function(){var e=this,t=!1;n&&"function"==typeof n.requestSubscribeMessage&&n.requestSubscribeMessage({tmplIds:r,success:function(e){console.log("[meishi][couponMsgScbs]====订阅消息success",e)},fail:function(e){console.log("[meishi][couponMsgScbs]订阅消息failed",e)},complete:function(i){console.log("[meishi][couponMsgScbs]====订阅消息success",i);var n=[];r.forEach((function(e){var t=i&&i[e]||"";n.push({templateId:e,auth:"accept"===t})})),e.postSubscribeMsg(n),e.lxReportProcess((function(t){return e.lxReport(a,t.msgSubscribe.view)})),t=e.isAllowMsgSubscribe(n),e.lxReportProcess((function(i){return e.lxReport(c,i.msgSubscribe.click,{button_name:t?1:0})}))},_bizType:"0501",_scenesType:"foodcouponddl,poiActivity,newappraise"})},handleOkClick:function(){var e=this;this.triggerEvent("onOk"),this.triggerSubscribeMsg(),this.lxReportProcess((function(t){return e.lxReport(c,t.buttonClick,{button_name:1})}))},handleClose:function(){this.triggerSubscribeMsg(),this.triggerClose()},handleBackClick:function(){this.triggerClose()},triggerClose:function(){var e=this;this.triggerEvent("onClose"),this.lxReportProcess((function(t){return e.lxReport(c,t.buttonClick,{button_name:0})}))},handleView:function(e){var t=this;console.log("[meishi][handleView]",{hasViewReported:!1,isVisible:e,lx:this.data.lxConfig}),e&&this.lxReportProcess((function(e){return t.lxReport(a,e.modalView)}))},lxReportProcess:function(e){if("function"==typeof e){var t=this.data,i=t.lxConfig,n=t.type;e(i||s[n||"maidan"]||s.maidan)}},lxReport:function(e,i,n){if(t.lx&&t.lx.moduleView&&t.lx.moduleClick){var o=e===a?t.lx.moduleView:t.lx.moduleClick,r={category:"meishi"};"tuangou"===this.data.type&&(r.cid="c_meishi_muloxd4i"),o(i,n,r)}}}});
},{isPage:false,isComponent:true,currentFile:'food/components/coupon-msg-subscribe/index.js'});require("food/components/coupon-msg-subscribe/index.js");