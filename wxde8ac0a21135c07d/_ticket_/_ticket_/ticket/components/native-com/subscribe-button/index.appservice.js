$gwx78_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_47 || [];
function gz$gwx78_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_47=true;
var x=['./ticket/components/native-com/subscribe-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_47_1()
var eJL=_n('view')
_rz(z,eJL,'bind:tap',0,e,s,gg)
var bKL=_n('slot')
_(eJL,bKL)
_(r,eJL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/subscribe-button/index.wxml'] = [$gwx78_XC_47, './ticket/components/native-com/subscribe-button/index.wxml'];else __wxAppCode__['ticket/components/native-com/subscribe-button/index.wxml'] = $gwx78_XC_47( './ticket/components/native-com/subscribe-button/index.wxml' );
	;__wxRoute = "ticket/components/native-com/subscribe-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/subscribe-button/index.js";define("ticket/components/native-com/subscribe-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=(require("../../../npm/regenerator-runtime/runtime.js"),s(require("../../../common/fetch/request"))),r=s(require("../../../controller/index")),i=s(require("../../../common/utils/subscribe-notice")),n=s(require("../../../common/WXAPI")),u=require("../../../common/enum/dealSubscribeType.js"),o=s(require("../../../common/utils/get-subscribe-start-time.js"));function s(e){return e&&e.__esModule?e:{default:e}}function a(e,t,r,i,n,u,o){try{var s=e[u](o),a=s.value}catch(e){return void r(e)}s.done?t(a):Promise.resolve(a).then(i,n)}var c=r.default.getInstance();function l(e){n.default.showToast({title:e,icon:"none",mask:!0,duration:2e3})}Component({properties:{queryType:{type:Number,value:u.QueryType.Shelf},dealId:{type:Number|String,value:""},poiId:{type:String,value:""},freeBookingDesc:{type:Number|String,value:""},dealStatus:{type:Number,value:u.DealStatus.AVAILABLE},subscribeInfo:{type:Object,value:{}},dealActivity:{type:Object,value:{}},spikeActivityInfo:{type:Object,value:{}}},methods:{handleClick:function(){var e=this;this.triggerEvent("onClickMc");var t=this.data,r=t.subscribeInfo,n=t.freeBookingDesc,o=t.dealId,s=(r||{}).subscribeType,a=n?"预约":"预订",c=n?"开约":"开售";s===u.SubscribeType.UnSubscribe?(0,i.default)("waitSaleNotice").then((function(t){t&&t.postList&&t.postList.length?e.postDealSubscribe(s).then((function(t){1===(null==t?void 0:t.subscribeCode)&&(e.triggerEvent("onClick",{dealId:o,subscribeType:u.SubscribeType.Subscribed}),l("已为你开启提醒，开始"+a+"前将通知你"))})).catch((function(){l("抱歉，订阅失败，请稍后重试")})):l("抱歉，订阅失败，请稍后重试")})):this.postDealSubscribe(s).then((function(t){1===(null==t?void 0:t.subscribeCode)&&(e.triggerEvent("onClick",{dealId:o,subscribeType:u.SubscribeType.UnSubscribe}),l("已取消提醒，可能错过产品"+c+"时间"))})).catch((function(){l("抱歉，取消失败，请稍后重试")}))},postDealSubscribe:function(r){var i,n=this;return(i=e().mark((function i(){var u,s,a,l,b,d,p,v,f,y,m,h,S;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=n.data,s=u.dealId,a=u.poiId,l=u.queryType,b=u.spikeActivityInfo,d=u.dealActivity,p=u.dealStatus,v=(0,o.default)(b,p,d),f=c.get("$user")||{},y=f.userId,m=void 0===y?"":y,h=f.token,S=void 0===h?"":h,a&&s&&v&&m&&S){e.next=5;break}throw new Error("订阅/取消订阅失败");case 5:return e.abrupt("return",t.default.post("postDealWxTemplateSubscription",{userId:m,token:S,dealId:s,poiId:a,type:r,queryType:l,startTime:v}).then((function(e){var t;if(1===(null==e||null===(t=e.data)||void 0===t?void 0:t.subscribeCode))return e.data;throw new Error("订阅/取消订阅失败")})).catch((function(){throw new Error("网络错误")})));case 6:case"end":return e.stop()}}),i)})),function(){var e=this,t=arguments;return new Promise((function(r,n){var u=i.apply(e,t);function o(e){a(u,r,n,o,s,"next",e)}function s(e){a(u,r,n,o,s,"throw",e)}o(void 0)}))})()}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/subscribe-button/index.js'});require("ticket/components/native-com/subscribe-button/index.js");