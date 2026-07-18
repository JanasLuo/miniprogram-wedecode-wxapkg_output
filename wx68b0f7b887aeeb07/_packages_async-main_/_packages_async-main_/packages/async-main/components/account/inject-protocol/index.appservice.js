$gwx58_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_76 || [];
function gz$gwx58_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleAgree'])
Z([3,'handleDisagree'])
Z([[7],[3,'popupDuration']])
Z([[7],[3,'needSkipSigned']])
Z([[2,'+'],[1,'z-index:'],[[2,'+'],[[7],[3,'zIndex']],[1,1]]])
Z([[7],[3,'showProtocol']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_76=true;
var x=['./packages/async-main/components/account/inject-protocol/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_76_1()
var h7Q=_mz(z,'a',['bind:agree',0,'bind:disagree',1,'duration',1,'needSkipSigned',2,'popupCustomStyle',3,'visible',4,'zIndex',5],[],e,s,gg)
_(r,h7Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/inject-protocol/index.wxml'] = [$gwx58_XC_76, './packages/async-main/components/account/inject-protocol/index.wxml'];else __wxAppCode__['packages/async-main/components/account/inject-protocol/index.wxml'] = $gwx58_XC_76( './packages/async-main/components/account/inject-protocol/index.wxml' );
	;__wxRoute = "packages/async-main/components/account/inject-protocol/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/account/inject-protocol/index.js";define("packages/async-main/components/account/inject-protocol/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("EYJL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1I83":function(t){t.exports=JSON.parse("{\"design\":[{\"type\":\"config\",\"profile\":{\"protocolEcloudType\":0,\"shopPrivacyCode\":[\"SHOP_USER_PRIVACY\"],\"theme\":\"#07c160\",\"agreeBtn\":\"允许\",\"bottomExtHeight\":0,\"buttonBorderRaduis\":0,\"showCancelButton\":true,\"showYouzanUserPrivacy\":true,\"showYouzanUserUse\":true}}]}")},EYJL:function(t,e,o){o.r(e);var r=o("u8kV"),n=o("QxN7"),u=o("DXKY"),c=o("9ZMt"),a=o("rx2o"),i=getApp(),{logSkynet:s}=n.platform.authLogger,h=[a.h,a.c,a.b];Object(r.b)({properties:{noAutoAuth:{type:Boolean,value:!1},zIndex:{type:Number,value:10100}},data:{showProtocol:!1,needSkipSigned:!0,popupDuration:300},attached(){this.initProtocol(),this.autoAuthProtocol()},detached(){this.getProtocol().then(t=>t.off({source:t.source}))},pageLifetimes:{show(){this.autoAuthProtocol()}},methods:{getProtocol(){if(!this.$_protocolPs){var t="inject-protocol_"+Date.now();this.$_protocolPs=o.e("packages/async-main/chunk").then(o.t.bind(null,"HsSF",7)).then(e=>{var{InvokeProtocol:o}=e;return new o({source:t})}).catch(e=>{throw this.$_protocolPs=null,s("Resolve passport-protocol failed",{from:t,error:e.message||e.msg||e}),e})}return this.$_protocolPs},handleAgree(){i.refreshUserAuthData().finally(()=>{Object(n.emitUserAuthSuccess)({authTypeList:["protocol"],authPopTypeList:["protocol"]})}),this.close(),this.getProtocol().then(t=>{t.trigger("agree")})},handleDisagree(){this.close()},close(){this.data.showProtocol&&u.a.trigger("account:user-authorize:behavior-finish"),this.setYZData({showProtocol:!1})},judgeIsBespokeProtocol:()=>Object(a.m)()?Promise.resolve(!0):Object(a.k)().then(t=>t.some(t=>!h.includes(t))),handleBespoke(t){var{needSkipSigned:e=!1}=t;this.judgeIsBespokeProtocol().then(t=>{t?this.setYZData({showProtocol:!0,needSkipSigned:e}):this.getProtocol().then(t=>t.trigger("disagree",a.a.NOT_BESPOKE))})},initProtocol(){var t=this;this.getProtocol().then(e=>{e.on("show",function(o){if(void 0===o&&(o={}),"vip-bespoke"===o.bizType)return t.handleBespoke(o);i.resolveTeeAPI().then(o=>{o.getUserPrivacy().then(o=>{var{protocol:r}=o;if(r)return t.close(),void e.trigger("agree");t.setYZData({showProtocol:!0,needSkipSigned:!0})})})},{playback:!0}),e.on("disagree",()=>{c.default.setGlobal("PROTOCOL_DENIED",!0)}),e.on("close",function(o){var{immediately:r,excludeSource:n}=void 0===o?{}:o;if(t.data.showProtocol&&(!n||n!==e.source)){var u=t.data.popupDuration,c={showProtocol:!1};r&&(c.popupDuration=0,setTimeout(()=>{t.setYZData({popupDuration:u})},300)),t.setYZData(c)}}),e.init(),this.triggerEvent("onProtocolInitListen")})},autoAuthProtocol(){this.properties.noAutoAuth||c.default.getGlobal("PROTOCOL_DENIED")||this.checkAutoAuth().then(t=>{t&&i.resolveTeeAPI().then(t=>{t.getUserPrivacy().then(t=>{var{protocol:e}=t;e||this.getProtocol().then(t=>t.auth({bizType:"auto-auth"}))})})})},checkAutoAuth(){var t=c.default.getGlobal("PROTOCOL_AUTO_AUTH");return"boolean"==typeof t?Promise.resolve(t):(this.__checkAuto||(this.__checkAuto=Object(n.request)({origin:"passport",path:"/api/authorize/protocol/can-auto-auth.json"}).then(t=>{var{support:e}=t;return this.__checkAuto=null,c.default.setGlobal("PROTOCOL_AUTO_AUTH",e),e}).catch(()=>(this.__checkAuto=null,!1))),this.__checkAuto)}}})},jQ93:function(t,e,o){var r=o("rmWm"),n=o.n(r).a,u=o("YIkY"),c=o.n(u).a;function a(t){return!0==(null!=(e=t)&&"object"==typeof e&&!1===Array.isArray(e))&&"[object Object]"===Object.prototype.toString.call(t);var e}var i=function(t){var e,o;return!1!==a(t)&&"function"==typeof(e=t.constructor)&&!1!==a(o=e.prototype)&&!1!==o.hasOwnProperty("isPrototypeOf")};e.a=function(t){var e,o=c(t);if("object"!==o&&"array"!==o)return n(t);for(var r=[],u=[{value:t,key:void 0,ctx:null}],a=function(){var t=u.shift(),{value:o,key:a,ctx:s}=t;r.forEach(t=>{if(t===o)throw new Error("Deep copy circular structure")});var{value:h,needCycle:l}=function(t){switch(c(t)){case"object":return i(t)?{value:new t.constructor,needCycle:!0}:{value:t,needCycle:!1};case"array":return{value:new t.constructor,needCycle:!0};default:return{value:n(t),needCycle:!1};}}(o);s?s[a]=h:e=h,l&&r.push(o),l&&Object.keys(o).forEach(t=>{u.push({value:o[t],key:t,ctx:h})})};u.length>0;)a();return e}},rx2o:function(t,e,o){o.d(e,"b",function(){return c}),o.d(e,"c",function(){return a}),o.d(e,"h",function(){return i}),o.d(e,"a",function(){return s}),o.d(e,"g",function(){return h}),o.d(e,"e",function(){return l}),o.d(e,"d",function(){return p}),o.d(e,"f",function(){return d}),o.d(e,"m",function(){return f}),o.d(e,"i",function(){return v}),o.d(e,"k",function(){return P}),o.d(e,"j",function(){return y}),o.d(e,"n",function(){return m}),o.d(e,"l",function(){return A}),o.d(e,"o",function(){return b});var r=o("jQ93"),n=o("1I83"),u=()=>getApp().resolveProtocol(),c="PLATFORM_USER_PRIVACY",a="PLATFORM_USER_USE",i="SHOP_USER_PRIVACY",s={NOT_BESPOKE:{code:1001,msg:"该商家没有定制协议"},USER_DISAGREE:{code:1002,msg:"用户拒绝签署协议"}},h="app:account:authorize:custom-ui-protocol-show",l="app:account:authorize:custom-ui-protocol-close",p="app:account:authorize:custom-ui-protocol-agree",d="app:account:authorize:custom-ui-protocol-disagree",g=()=>{try{var{design:t=[]}=n||{};return Object(r.a)(t[0].profile||{})}catch(t){return{}}},f=()=>1===g().protocolEcloudType,v=()=>{var{protocolEcloudType:t,shopPrivacyCode:e,showYouzanUserPrivacy:o,showYouzanUserUse:r}=g();if(1===t){var n=Array.isArray(e)?e:[e];return o&&n.push(c),r&&n.push(a),n}return[]},P=function(t){var{ignoreCache:e=!1}=void 0===t?{}:t,{protocolEcloudType:o}=g();return 1===o?Promise.resolve(v()):u().then(t=>{var{getProtocolData:o}=t;return o(void 0,{ignoreCache:e}).then(t=>{var{protocolCode:e}=t;return e})})},y=()=>new Promise(t=>{P().then(e=>{u().then(o=>{var{getProtocolData:r}=o;r(e).then(e=>{var{protocolData:o}=e;t(o)})})})}),m=()=>y().then(t=>u().then(e=>{var{protocolSign:o}=e;return o(t.map(t=>t.agreementTplId))})),A=t=>{if(f()){var{theme:e,agreeBtn:o,buttonBorderRaduis:r,showCancelButton:n,bottomExtHeight:u}=g();t.isUIComponent=!0,t.theme=e,t.yunBottomExtHeight=u||0,t.btnConfig.agreeBtn=o,t.btnConfig.hideDisagree=!n,t.btnConfig.customStyle=r?"border-radius: "+r+"px !important;":""}return t},b=function(t,e,o){if(void 0===o&&(o=[]),f())return t.triggerAsync(e,...o)}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/account/inject-protocol/index.js'});require("packages/async-main/components/account/inject-protocol/index.js");