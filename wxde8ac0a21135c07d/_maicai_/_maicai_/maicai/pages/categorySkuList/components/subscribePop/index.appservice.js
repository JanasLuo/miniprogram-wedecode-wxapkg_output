$gwx61_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_105 || [];
function gz$gwx61_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([3,'stopPropagation'])
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'reportMV'])
Z([[7],[3,'mvBid']])
Z(z[0])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/subscribe-popup-header.617400.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_105=true;
var x=['./maicai/pages/categorySkuList/components/subscribePop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_105_1()
var e2NB=_mz(z,'popup',['bind:close',0,'catch:touchmove',1,'show',1,'type',2],[],e,s,gg)
var b3NB=_mz(z,'mv-component',['bindmvReport',4,'mvBid',1],[],e,s,gg)
var o4NB=_mz(z,'image',['bindtap',6,'src',1],[],e,s,gg)
_(b3NB,o4NB)
_(e2NB,b3NB)
_(r,e2NB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/categorySkuList/components/subscribePop/index.wxml'] = [$gwx61_XC_105, './maicai/pages/categorySkuList/components/subscribePop/index.wxml'];else __wxAppCode__['maicai/pages/categorySkuList/components/subscribePop/index.wxml'] = $gwx61_XC_105( './maicai/pages/categorySkuList/components/subscribePop/index.wxml' );
	;__wxRoute = "maicai/pages/categorySkuList/components/subscribePop/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/categorySkuList/components/subscribePop/index.js";define("maicai/pages/categorySkuList/components/subscribePop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor").getApp,t=require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,r=t(require("../../../../npm/@babel/runtime/regenerator/index.js")),i=t(require("../../../../npm/@babel/runtime/helpers/asyncToGenerator.js")),n=require("../../../../subscribe/interface.js"),a=require("../../../../utils/logger.js"),s=require("../../../../utils/component.js"),o=e();s({properties:{show:{type:Boolean,value:!1},scene:{type:String,value:n.SubscriptionSceneCodeEnum.CATEGORY},mvBid:{type:String,value:"b_chaoshi_lwpakyfp_mv"},mcBid:{type:String,value:"b_chaoshi_lwpakyfp_mc"},resultBid:{type:String,value:"b_chaoshi_l8j9l9id_mv"}},data:{cancelButtonText:"不需要",confirmButtonText:"提醒我"},methods:{reportMV:function(e){if(e&&e.detail){var t=(e.detail||{}).mvBid;t&&o.$lxLog.mv(t)}},handleClose:function(){this.triggerEvent("close")},handleFinish:function(){this.triggerEvent("finish")},handleCancel:function(){var e;o.$lxLog.mc(this.properties.mcBid,{button_text:this.data.cancelButtonText}),null===(e=o.$subscribeManager)||void 0===e||e.recordSubscribeCount(this.properties.scene,!1),this.handleFinish()},handleClickReminder:function(){var e=this;return(0,i.default)(r.default.mark((function t(){var i,n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e.handleClose(),o.$lxLog.mc(e.properties.mcBid,{button_text:e.data.confirmButtonText}),t.next=5,null===(i=o.page())||void 0===i?void 0:i.subscribeMessage(e.properties.scene);case 5:"accept"===(null==(n=t.sent)?void 0:n.isAlways)?o.page().toast("已订阅，请留意微信服务通知"):"reject"===(null==n?void 0:n.isAlways)&&o.page().toast("提醒失败，请在小程序右上角“设置”中，打开消息开关"),o.$lxLog.mv(e.properties.resultBid,{authorization_result:(null==n?void 0:n.status)||""}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),a.log.warn("分类页订阅",t.t0.message);case 13:return t.prev=13,setTimeout((function(){e.handleFinish()}),1500),t.finish(13);case 16:case"end":return t.stop()}}),t,null,[[0,10,13,16]])})))()},stopPropagation:function(){}}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/categorySkuList/components/subscribePop/index.js'});require("maicai/pages/categorySkuList/components/subscribePop/index.js");