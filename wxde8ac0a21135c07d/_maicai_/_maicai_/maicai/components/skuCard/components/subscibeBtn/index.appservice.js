$gwx61_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_56 || [];
function gz$gwx61_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_56=true;
var x=['./maicai/components/skuCard/components/subscibeBtn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_56_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/skuCard/components/subscibeBtn/index.wxml'] = [$gwx61_XC_56, './maicai/components/skuCard/components/subscibeBtn/index.wxml'];else __wxAppCode__['maicai/components/skuCard/components/subscibeBtn/index.wxml'] = $gwx61_XC_56( './maicai/components/skuCard/components/subscibeBtn/index.wxml' );
	;__wxRoute = "maicai/components/skuCard/components/subscibeBtn/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/skuCard/components/subscibeBtn/index.js";define("maicai/components/skuCard/components/subscibeBtn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor").getApp,t=require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,r=t(require("../../../../npm/@babel/runtime/regenerator/index.js")),a=t(require("../../../../npm/@babel/runtime/helpers/objectDestructuringEmpty.js")),u=t(require("../../../../npm/@babel/runtime/helpers/asyncToGenerator.js")),s=t(require("../../../../npm/@babel/runtime/helpers/extends.js")),n=require("../../../../utils/request.js"),i=require("../../../../utils/component.js"),o=e(),l=o.$event.CONTANTS.UPDATE_SUBSCRIBE_STATUE,c=require("../../../../utils/subscribeMsg.js").subscribe,p=require("../../../mvComp/index.js");i(new(function(){function e(){this.behaviors=[p],this.methods={updateState:function(e){var t=e.status;e.skuId===this.data.skuId&&this.setData({innerSubStatus:t})},lxClick:function(e){var t=this.data,r=t.lxData,a=t.skuId,u=r.bid;u?(o.$lxLog.mc(u,(0,s.default)({},r.val,{switch_type:e})),console.log("订阅埋点: ",u,(0,s.default)({},r.val,{switch_type:e}))):console.warn(a,": 缺少订阅埋点")},subscribe:function(){var e=this;return(0,u.default)(r.default.mark((function t(){var u,s,n,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u=e.data,s=u.innerSubStatus,u.skuId,!(1===s||e.data.subStatus&&-1===s)){t.next=7;break}e.lxClick("off"),t.next=22;break;case 7:return e.lxClick("on"),t.prev=8,t.next=11,c(["skuArrive"]);case 11:t.next=22;break;case 13:if(t.prev=13,t.t0=t.catch(8),console.error("失败：",t.t0),"99994"!==t.t0.errCode&&"99998"!==t.t0.errCode){t.next=19;break}return o.page().toast(t.t0.errMsg),t.abrupt("return");case 19:n=t.t0,(0,a.default)(n.errData),(i=n.errData.data)&&Object.keys(i).every((function(e){return"reject"!==i[e]}))?o.page().toast("订阅失败 请稍后重试"):o.page().toast("请打开订阅模板功能，重新尝试"),console.error("-".repeat(20),"失败",t.t0);case 22:case"end":return t.stop()}}),t,null,[[8,13]])})))()},requestSub:function(e){var t=this;return(0,u.default)(r.default.mark((function a(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,(0,n.get)({url:"/sub/arrival",params:{poiId:o.$poiId,skuId:t.data.skuId,op:e}});case 2:return r.abrupt("return",r.sent);case 3:case"end":return r.stop()}}),a)})))()}},this.properties={isHorizontal:{type:Boolean,value:!1},smallSize:{type:Boolean,value:!1},skuId:{type:Number,value:-1},customStyle:{type:String,value:""},subStatus:{type:Boolean,value:!1},lxData:{type:Object,value:{}},mvBid:{type:String,value:""},mvLxParams:{type:Object,value:{}}},this.data={innerSubStatus:-1}}var t=e.prototype;return t.created=function(){this.updateStateThis=this.updateState.bind(this)},t.attached=function(){o.$event.on(l,this.updateStateThis)},t.detached=function(){o.$event.off(l,this.updateStateThis)},e}()));
},{isPage:false,isComponent:true,currentFile:'maicai/components/skuCard/components/subscibeBtn/index.js'});require("maicai/components/skuCard/components/subscibeBtn/index.js");