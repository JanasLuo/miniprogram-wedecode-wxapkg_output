$gwx11_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_24 || [];
function gz$gwx11_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_24=true;
var x=['./pages/video_channel/interact-task/components/exchange-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = [$gwx11_XC_24, './pages/video_channel/interact-task/components/exchange-item/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = $gwx11_XC_24( './pages/video_channel/interact-task/components/exchange-item/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-item/index.js";define("pages/video_channel/interact-task/components/exchange-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function n(e){return function(){var n=e.apply(this,arguments);return new Promise(function(e,t){function o(r,a){try{var c=n[r](a),i=c.value}catch(e){return void t(e)}if(!c.done)return Promise.resolve(i).then(function(e){o("next",e)},function(e){o("throw",e)});e(i)}return o("next")})}}var t=require("../../../../../bases/component.js"),o=require("../../../common/log"),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),a=require("../../../../../common/utils"),c=e(require("../../../../../common/toast/toast")),i=e(require("../../popup")),s=require("../../../common/runtime"),u={data:{},created:function(){console.log(this),this.handleExchange=(0,a.throttle)(this.handleExchange,1e3)},ready:function(){},detached:function(){},computed:{},properties:{redPacketInfo:{type:Object,value:{}}},methods:{handleExchange:function(e){var t=this;return n(s.mark(function n(){var a,u,d,h;return s.wrap(function(n){for(;;)switch(n.prev=n.next){case 0:if((a=e.currentTarget.dataset.redpacketinfo).completionFlag){n.next=15;break}return n.prev=2,n.next=5,r.default.doExchange({encryptAssignmentId:a.encryptAssignmentId});case 5:u=n.sent,console.log("-----兑换结果----",u),d=u.data,h=void 0===d?{}:d,u&&0===u.code&&0===u.subCode&&u.data?i.show({exchangeSuccessShow:!0,redPacketInfo:h.hbInfo}):1022===u.subCode?i.show({exchangeFailShow:!0,failInfo:{title:"兑换失败,直播币不足",desc:"赶紧去做任务吧~",btnText:"去赚直播币吧",eventId:"W_jdgwxcx_VideoMission_ExchangeFail"}}):c.show({icon:"none",content:u.message||"系统开小差了，请稍后试试~"}),o.ZwReport.click({eid:"W_jdgwxcx_VideoMission_ExchangeMoney",pageId:"W_jdgwxcx_VideoMission",eparam:{subcode:u.subCode,value:u.data&&u.data.hbInfo&&u.data.hbInfo.discount?u.data.hbInfo.discount:"-100"}}),n.next=15;break;case 12:n.prev=12,n.t0=n.catch(2),c.show({icon:"none",content:"系统开小差了，请稍后试试~"});case 15:case"end":return n.stop()}},n,t,[[2,12]])}))()}}};new t.JDComponent(u);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-item/index.js'});require("pages/video_channel/interact-task/components/exchange-item/index.js");