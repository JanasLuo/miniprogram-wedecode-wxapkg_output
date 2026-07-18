$gwx22_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_79 || [];
function gz$gwx22_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTips']])
Z([3,'_tic'])
Z([1,true])
Z(z[0])
Z([3,'199'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_79=true;
var x=['./packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_79_1()
var hGV=_v()
_(r,hGV)
if(_oz(z,0,e,s,gg)){hGV.wxVkey=1
var oHV=_mz(z,'a',['bind:_init',1,'mask',1,'show',2,'zIndex',3],[],e,s,gg)
_(hGV,oHV)
}
hGV.wxXCkey=1
hGV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.wxml'] = [$gwx22_XC_79, './packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.wxml'];else __wxAppCode__['packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.wxml'] = $gwx22_XC_79( './packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.wxml' );
	;__wxRoute = "packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.js";define("packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("A2+v",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"A2+v":function(e,s,t){t.r(s);var i=t("eijD"),c=t("LpYb"),r=t("KDJo"),h=t("YeA1"),o=getApp(),a={data:()=>({templateIds:[],activityTemplateIds:[],showTips:!1,pageId:null,hasSubscribe:!1,showWxSubscribe:!1,isWscSingleStore:!1,isInWhiteList:!1}),created(){Object(h.b)(this,{kdtId:e=>{Object(c.b)(e).then(e=>{this.isWscSingleStore=Object(r.e)(e),this.isWscSingleStore&&(this.fetchTemplateIds(),this.pageId=3,this.queryWechatSubscribeResult())})},showWxSubscribe:e=>{this.showWxSubscribe=e}}),this.ctx.process.define("showSubscription",this.showSubscription)},methods:{fetchTemplateIds(){Object(c.c)({scene:"afterPaySuccess"}).then(e=>{this.templateIds=(null==e?void 0:e.templateIdList)||[]})},showSubscription(){var{templateIds:e=[],activityTemplateIds:s=[],isWscSingleStore:t,showWxSubscribe:i}=this,c=this.isInWhiteList?[].concat((e||[]).filter(e=>!!e),s||[]):e;return(this.isInWhiteList?c.length:t)&&i?new Promise(e=>{this.isInWhiteList,this.requestSubscribeMessagePush(c,e)}):Promise.resolve()},requestSubscribeMessagePush(e,s){this.ctx.process.invokePipe("requestSubscribeMessagePush",{templates:e,onFail:e=>{o.logger.requestError({name:"wxSubscribeError",message:"订阅微信通知失败",alert:"info",detail:e}),s()},onSuccess:e=>{JSON.stringify(e).indexOf("accept")>-1?(this.hasSubscribe=!0,this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"allow_click",en:"点击允许",pt:"trade"})):this.ctx.logger&&this.ctx.logger.log({et:"click",ei:"cancle_click",en:"点击取消",pt:"trade"}),this.ctx.process.invoke("mutateState",e=>{e.changeSubscribe=!0}),s()},onShowTips:()=>{this.showTips=!0},onCloseTips:()=>{this.showTips=!1}})},queryWechatSubscribeResult(){var e=this;return Object(i.a)(function*(){e.isInWhiteList=yield Object(c.a)(),e.isInWhiteList&&e.ctx.process.invokePipe("queryWechatSubscribeResult",e.pageId).then(function(s){var{templateList:t=[]}=void 0===s?{}:s;t instanceof Array&&t.length&&(e.activityTemplateIds=t.filter(e=>!!e&&!!e.templateId))})})()},closeTips(){this.showTips=!1}},ud:!0},l=t("9ZMt");s.default=l.default.component(a)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.js'});require("packages/trade-buy/rt/trade-buy-subscription-msg-local/rt/Main.js");