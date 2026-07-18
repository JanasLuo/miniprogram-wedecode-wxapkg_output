$gwx44_XC_154=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_154 || [];
function gz$gwx44_XC_154_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_154_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_154_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_154_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_154_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_154_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_154=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_154=true;
var x=['./youxuan-sub-1/e1c3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_154_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_154";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_154();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-1/e1c3.wxml'] = [$gwx44_XC_154, './youxuan-sub-1/e1c3.wxml'];else __wxAppCode__['youxuan-sub-1/e1c3.wxml'] = $gwx44_XC_154( './youxuan-sub-1/e1c3.wxml' );
	;__wxRoute = "youxuan-sub-1/e1c3";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-1/e1c3.js";define("youxuan-sub-1/e1c3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,i=t().yx_req("./7ad3.js"),s=t().yx_req("./1838.js"),r=s(t().yx_req("./9af8.js")),u=s(t().yx_req("./8e21.js")),a=t().yx_req("./fd1c.js"),n=t().yx_req("./6b85.js"),S=t().yx_req("./b8a1.js")(e),o=t(),c=o.$event.CONTANTS.UPDATE_SUBSCRIBE_STATUE,p=t().yx_req("./2873.js"),d=p.subscribeAll,R=p.unsubscribeAll;S(new function(){this.attached=function(){this.updateStateThis=this.updateState.bind(this),o.$event.on(c,this.updateStateThis)},this.detached=function(){o.$event.off(c,this.updateStateThis)},this.methods={updateState:function(t){var e=t.status;t.skuId===this.data.skuId&&this.setData({innerSubStatus:e})},lxClick:function(t){if(this.data.isReportLxByTriggerEvent)this.triggerEvent("proxyLxEvent",{type:n.LxEventTypes.RemindClick,options:{switch_type:t}},{bubbles:!0});else{var e=this.data,i=e.lxData;e.skuId,i.bid&&o.$lxLog.mc(i.bid,(0,u.default)({},i.val,{switch_type:t}),i.cid)}},subscribe:function(t){var e=this;return(0,r.default)(i.mark((function t(){var s,r,u,n,S,p,b,_;return i.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=e.data,r=s.innerSubStatus,u=s.skuId,!(1===r||e.data.subStatus&&-1===r)){t.next=13;break}return e.lxClick("off"),n=e.getSkuArriveSubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.MAJOR,a.SKU_ARRIVE_SUBSCRIBE_STATUS.UNSUBSCRIBE),S=e.getSeckillActivitySubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),e.getCouponExpirationSubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),b=[n,S],t.next=10,R(b);case 10:p=t.sent,t.next=22;break;case 13:return e.lxClick("on"),n=e.getSkuArriveSubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.MAJOR,a.SKU_ARRIVE_SUBSCRIBE_STATUS.SUBSCRIBE),S=e.getSeckillActivitySubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),e.getCouponExpirationSubscribeRequest(a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),_=[n,S],t.next=21,d(_);case 21:p=t.sent;case 22:if(1!==p.success&&4!==p.status){t.next=24;break}return t.abrupt("return");case 24:o.$event.emit(c,{status:p.status,skuId:u}),e.setData({innerSubStatus:p.status});case 26:case"end":return t.stop()}}),t)})))()},getSeckillActivitySubscribeRequest:function(t){return void 0===t&&(t=a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),{subType:"seckillActivity",major:t,params:{poiId:o.$poi.getPoiId()||"",poiIdStr:o.$poi.getPoiIdStr()||""}}},getSkuArriveSubscribeRequest:function(t,e){return void 0===t&&(t=a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),{subType:"skuArrive",major:t,params:{poiId:o.$poi.getPoiId()||"",poiIdStr:o.$poi.getPoiIdStr()||"",skuId:this.data.skuId||"",op:e}}},getCouponExpirationSubscribeRequest:function(t){return void 0===t&&(t=a.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),{subType:"couponExpire",major:t,params:{poiId:o.$poi.getPoiId()||"",poiIdStr:o.$poi.getPoiIdStr()||""}}}},this.properties={skuId:{type:Number,value:-1},subStatus:{type:Boolean,value:!1},type:{type:String,value:""},isReportLxByTriggerEvent:Boolean},this.data={innerSubStatus:-1}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-1/e1c3.js'});require("youxuan-sub-1/e1c3.js");