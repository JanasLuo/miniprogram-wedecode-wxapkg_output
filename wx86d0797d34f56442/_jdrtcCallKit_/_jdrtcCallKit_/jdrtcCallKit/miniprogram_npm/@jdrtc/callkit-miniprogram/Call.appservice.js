$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'multi']],[1,'timer-multi'],[1,'timer-single']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleVideo']])
Z([[7],[3,'isCountdown']])
Z([[7],[3,'isPartnerJoined']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleAudio']])
Z([3,'otoaudio-container'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joining']],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'inviting']]],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'answer']]])
Z([3,'_tapMicrophone'])
Z([3,'otoauido-op-container'])
Z([[7],[3,'micOn']])
Z([[2,'!'],[[7],[3,'micOn']]])
Z(z[2])
Z([3,'otovideo-container'])
Z([[2,'!'],[[7],[3,'playerPause']]])
Z([[2,'==='],[[7],[3,'theme']],[1,'cm']])
Z([[2,'!=='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joined']])
Z([[2,'==='],[[7],[3,'theme']],[1,'hy']])
Z(z[16])
Z([[7],[3,'showUrgeBtn']])
Z(z[8])
Z([3,'otovideo-op-container'])
Z(z[10])
Z(z[11])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[7],[3,'mode']],[1,'multi']])
Z([3,'multi'])
Z([3,'key'])
Z([3,'value'])
Z([[7],[3,'peersArray']])
Z([3,'id'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'view-fullsize'],[[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'peersNum']],[1,0]],[[2,'<='],[[7],[3,'peersNum']],[1,3]]],[1,'view-size-175'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'peersNum']],[1,3]],[[2,'<='],[[7],[3,'peersNum']],[1,8]]],[1,'view-size-115'],[1,'view-size-85']]]])
Z([a,[3,'position: '],[[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'absolute'],[1,'relative']],[3,'; margin: 5rpx;']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'peerState']],[1,'inviting']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'pstn']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'jdh.jiayi_dyf']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'options']],[[6],[[7],[3,'options']],[3,'addMember']]],[[2,'!'],[[7],[3,'bubbleDisplayed']]]])
Z([3,'multi-ops'])
Z(z[8])
Z([3,'muti-op-container'])
Z(z[10])
Z(z[11])
Z([3,'_tapCamera'])
Z(z[40])
Z([[7],[3,'camOn']])
Z([[2,'!'],[[7],[3,'camOn']]])
Z([[6],[[7],[3,'options']],[3,'addMember']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
else{cI.wxVkey=2
}
cI.wxXCkey=1
_(hG,oH)
}
else{hG.wxVkey=2
}
hG.wxXCkey=1
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',6,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,7,e,s,gg)){aL.wxVkey=1
}
var tM=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,10,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,11,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
aL.wxXCkey=1
_(xC,lK)
}
var oD=_v()
_(oB,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',13,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,14,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,15,e,s,gg)){oR.wxVkey=1
var cT=_v()
_(oR,cT)
if(_oz(z,16,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,17,e,s,gg)){fS.wxVkey=1
var hU=_v()
_(fS,hU)
if(_oz(z,18,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
if(_oz(z,19,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
hU.wxXCkey=1
}
var cW=_mz(z,'view',['catchtap',20,'class',1],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,22,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,23,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(cW,aZ)
if(_oz(z,24,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(cW,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(oP,cW)
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(oD,oP)
}
var fE=_v()
_(oB,fE)
if(_oz(z,26,e,s,gg)){fE.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',27,e,s,gg)
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'view',['class',32,'style',1],[],f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,34,f7,o6,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,35,f7,o6,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,36,f7,o6,gg)){lCB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,30,x5,e,s,gg,o4,'value','key','id')
var b3=_v()
_(e2,b3)
if(_oz(z,37,e,s,gg)){b3.wxVkey=1
}
var aDB=_n('view')
_rz(z,aDB,'class',38,e,s,gg)
var eFB=_mz(z,'view',['catchtap',39,'class',1],[],e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,41,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,42,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(aDB,eFB)
var xIB=_mz(z,'view',['catchtap',43,'class',1],[],e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,45,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,46,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(aDB,xIB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,47,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
_(e2,aDB)
b3.wxXCkey=1
_(fE,e2)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'] = [$gwx6_XC_0, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'] = $gwx6_XC_0( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml' );
	;__wxRoute = "jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call";__wxRouteBegin = true;__wxAppCurrentFile__="jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.js";define("jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../jdrtcCallKit/@babel/runtime/helpers/typeof"),e=require("./_constants"),r=function(t){return t&&t.__esModule?t:{default:t}}(require("./_pusher")),a=require("./_util"),n=require("./async-mutex.js");function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function i(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);e&&(a=a.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,a)}return r}function s(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?i(Object(r),!0).forEach((function(e){h(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):i(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function c(){c=function(){return e};var t,e={},r=Object.prototype,a=r.hasOwnProperty,n=Object.defineProperty||function(t,e,r){t[e]=r.value},i="function"==typeof Symbol?Symbol:{},s=i.iterator||"@@iterator",u=i.asyncIterator||"@@asyncIterator",l=i.toStringTag||"@@toStringTag";function h(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{h({},"")}catch(t){h=function(t,e,r){return t[e]=r}}function p(e,r,a,o){var i,s,c,u,l=r&&r.prototype instanceof y?r:y,h=Object.create(l.prototype),p=new O(o||[]);return n(h,"_invoke",{value:(i=e,s=a,c=p,u=d,function(e,r){if(u===E)throw new Error("Generator is already running");if(u===v){if("throw"===e)throw r;return{value:t,done:!0}}for(c.method=e,c.arg=r;;){var a=c.delegate;if(a){var n=A(a,c);if(n){if(n===_)continue;return n}}if("next"===c.method)c.sent=c._sent=c.arg;else if("throw"===c.method){if(u===d)throw u=v,c.arg;c.dispatchException(c.arg)}else"return"===c.method&&c.abrupt("return",c.arg);u=E;var o=f(i,s,c);if("normal"===o.type){if(u=c.done?v:m,o.arg===_)continue;return{value:o.arg,done:c.done}}"throw"===o.type&&(u=v,c.method="throw",c.arg=o.arg)}})}),h}function f(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=p;var d="suspendedStart",m="suspendedYield",E="executing",v="completed",_={};function y(){}function g(){}function T(){}var P={};h(P,s,(function(){return this}));var b=Object.getPrototypeOf,C=b&&b(b(V([])));C&&C!==r&&a.call(C,s)&&(P=C);var w=T.prototype=y.prototype=Object.create(P);function x(t){["next","throw","return"].forEach((function(e){h(t,e,(function(t){return this._invoke(e,t)}))}))}function S(t,e){var r;n(this,"_invoke",{value:function(n,i){function s(){return new e((function(r,s){!function r(n,i,s,c){var u=f(t[n],t,i);if("throw"!==u.type){var l=u.arg,h=l.value;return h&&"object"==o(h)&&a.call(h,"__await")?e.resolve(h.__await).then((function(t){r("next",t,s,c)}),(function(t){r("throw",t,s,c)})):e.resolve(h).then((function(t){l.value=t,s(l)}),(function(t){return r("throw",t,s,c)}))}c(u.arg)}(n,i,r,s)}))}return r=r?r.then(s,s):s()}})}function A(e,r){var a=r.method,n=e.iterator[a];if(n===t)return r.delegate=null,"throw"===a&&e.iterator.return&&(r.method="return",r.arg=t,A(e,r),"throw"===r.method)||"return"!==a&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+a+"' method")),_;var o=f(n,e.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,_;var i=o.arg;return i?i.done?(r[e.resultName]=i.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,_):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,_)}function N(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function D(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function O(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(N,this),this.reset(!0)}function V(e){if(e||""===e){var r=e[s];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var n=-1,i=function r(){for(;++n<e.length;)if(a.call(e,n))return r.value=e[n],r.done=!1,r;return r.value=t,r.done=!0,r};return i.next=i}}throw new TypeError(o(e)+" is not iterable")}return n(w,"constructor",{value:g.prototype=T,configurable:!0}),n(T,"constructor",{value:g,configurable:!0}),g.displayName=h(T,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,T):(t.__proto__=T,h(t,l,"GeneratorFunction")),t.prototype=Object.create(w),t},e.awrap=function(t){return{__await:t}},x(S.prototype),h(S.prototype,u,(function(){return this})),e.AsyncIterator=S,e.async=function(t,r,a,n,o){void 0===o&&(o=Promise);var i=new S(p(t,r,a,n),o);return e.isGeneratorFunction(r)?i:i.next().then((function(t){return t.done?t.value:i.next()}))},x(w),h(w,l,"Generator"),h(w,s,(function(){return this})),h(w,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var a in e)r.push(a);return r.reverse(),function t(){for(;r.length;){var a=r.pop();if(a in e)return t.value=a,t.done=!1,t}return t.done=!0,t}},e.values=V,O.prototype={constructor:O,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(D),!e)for(var r in this)"t"===r.charAt(0)&&a.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function n(a,n){return s.type="throw",s.arg=e,r.next=a,n&&(r.method="next",r.arg=t),!!n}for(var o=this.tryEntries.length-1;0<=o;--o){var i=this.tryEntries[o],s=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=a.call(i,"catchLoc"),u=a.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;0<=r;--r){var n=this.tryEntries[r];if(n.tryLoc<=this.prev&&a.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=e&&e<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=e,o?(this.method="next",this.next=o.finallyLoc,_):this.complete(i)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),_},finish:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),D(r),_}},catch:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var a=r.completion;if("throw"===a.type){var n=a.arg;D(r)}return n}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,a){return this.delegate={iterator:V(e),resultName:r,nextLoc:a},"next"===this.method&&(this.arg=t),_}},e}function u(t,e,r,a,n,o,i){try{var s=t[o](i),c=s.value}catch(t){return void r(t)}s.done?e(c):Promise.resolve(c).then(a,n)}function l(t){return function(){var e=this,r=arguments;return new Promise((function(a,n){var o=t.apply(e,r);function i(t){u(o,a,n,i,s,"next",t)}function s(t){u(o,a,n,i,s,"throw",t)}i(void 0)}))}}function h(t,e,r){return(e=p(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function p(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0===r)return("string"===e?String:Number)(t);var a=r.call(t,e||"default");if("object"!=o(a))return a;throw new TypeError("@@toPrimitive must return a primitive value.")}(t,"string");return"symbol"==o(e)?e:String(e)}Component({properties:{mode:{type:String,value:""},theme:{type:String,value:""},peersArray:{type:null|Array,value:[]},peersNum:{type:Number,value:0},partner:{type:Object,optionalTypes:null},options:{type:Object,optionalTypes:null},isPartnerJoined:{type:Boolean,value:!1}},data:{currentRoom:null,pusher:null,micOn:!0,camOn:!1,selfVideoFullscreen:!1,peerVideoFullscreen:!1,minimized:!1,isCountdown:!1,callTimer:null,callTimerCount:0,callTimerCountFormat:"00:00",countDownCallTimer:null,countDownCallTimerCount:0,countDownCallTimerCountFormat:"00:00",endTimer:null,pusherZooming:!1,playerZooming:!1,playerZoomingId:"",selfWindowFullscreen:!1,pusherFloat:!0,playerFloat:!1,playerPause:!1,defaultAvatar:"./svgs/default-avatar.svg",enableAgc:!0,enableAns:!0,enableEarMonitor:!1,enableAutoFocus:!0,minBitrate:200,maxBitrate:1e3,videoWidth:360,videoHeight:640,fps:15,frontCamera:"front",localMirror:"auto",audioVolumeType:"auto",isPartnerJoinedHandled:!1,showUrgeBtn:!1,urgeBtnClicked:!1,callingText:"",partnerAvatar:"",partnerName:"",avatar:""},observers:{partner:function(t){t&&getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.RTCVIEW_CALLING_OBSER_PARTNER,msg:"###通话页### 监听到对端 ".concat(t.id," 成员对象发生了变化"),state:t.peerState,externalInfo:t.externalInfo})},isPartnerJoined:function(t){if(1==t&&!0!==this.data.isPartnerJoinedHandled){this.setData({isPartnerJoinedHandled:!0});var e=getApp().globalData.callKit,r=e.data.countdown,n=Number(r);this.setData({countDownCallTimerCount:n,countDownCallTimerCountFormat:(0,a.formatCallTime)(n)},(function(){})),this._startCallCountDownTimer(),e.cleanupTimeoutTimer(),e.cleanupUrgeTimer()}}},lifetimes:{attached:function(){var t=this,r=getApp().globalData.callKit,a=r.data.countdown;Number(a),this.setData({isCountdown:!!a},(function(){t.data.isCountdown||t._startCallTimer()})),this.setData({callingText:r.data.callingText}),this.setData({avatar:r.data.avatar,partnerAvatar:r.data.partnerAvatar,partnerName:r.data.partnerName},(function(){r.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.CALL_PAGE_SET_AVATAR,msg:"###通话页### 设置头像",avatar:r.data.avatar,partnerAvatar:r.data.partnerAvatar,partnerName:r.data.partnerName})}));var o=wx.getSystemInfoSync();this._isAndroid=/Android/i.test(o.system),r.setCallPageContext(this);var i=r.data.currentRoom,s=r.data.pushurl;this._startLivePusher(i,s),this.setData({currentRoom:i}),setTimeout((function(){r.data.bubbleDisplayed=!0,t.setData({bubbleDisplayed:r.data.bubbleDisplayed})}),2e3),this._reconnecting=!1,this._streamPlayStateOn=!1,this._mutex=new n.Mutex},detached:function(){this.livePlayerContext&&(this.livePlayerContext.stop({success:function(){},fail:function(){}}),this.livePlayerContext=null),this._livePusherContext&&(this._livePusherContext.stop({success:function(t){},fail:function(t){}}),this._livePusherContext=null),this.data.callTimer&&clearInterval(this.data.callTimer),this.data.countDownCallTimer&&clearInterval(this.data.countDownCallTimer),this.data.urgeTimer&&clearTimeout(this.data.urgeTimer),this.setData(h({callTimer:null,callTimerCount:0,callTimerCountFormat:"00:00",countDownCallTimer:null,countDownCallTimerCount:0},"countDownCallTimerCount","00:00")),this.triggerEvent(e.RTCVIEW_COMPONENT_EVENT.CALLING_PAGE_DETACHED,{},{bubbles:!0})}},methods:{datasetter:function(t,e){this.setData(h({},t,e))},_setPusherConfig:function(t){var e=this;return new Promise((function(a){e.data.pusher?Object.assign(e.data.pusher,t):e.data.pusher=new r.default(t),e.setData({pusher:e.data.pusher},(function(){a(t)}))}))},_startLivePusher:function(t,r){var a=this;return l(c().mark((function n(){var o,i,s,u,h,p,f,d;return c().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=getApp().globalData.callKit,n.prev=2,i=a.properties.mode,s={url:r,mode:"RTC",enableCamera:"singleVideo"===i,enableMic:!0,enableAgc:a.data.enableAgc,enableAns:a.data.enableAns,enableEarMonitor:a.data.enableEarMonitor,enableAutoFocus:a.data.enableAutoFocus,enableZoom:!1,minBitrate:a.data.minBitrate,maxBitrate:a.data.maxBitrate,videoWidth:a.data.videoWidth,videoHeight:a.data.videoHeight,fps:a.data.fps,frontCamera:a.data.frontCamera,localMirror:a.data.localMirror,audioQuality:"high",audioVolumeType:a.data.audioVolumeType},u=t.profile,h=o.getProfiles(),Array.isArray(h)&&h.length&&h.forEach((function(t){var e=t.name,r=t.width,a=t.height,n=t.fps;"DEFAULT"==e&&(s.videoWidth=r,s.videoHeight=a,s.fps=n)})),u&&(p=u.width,f=u.height,d=u.fps,s.videoWidth=p,s.videoHeight=f,s.fps=d),n.next=12,a._setPusherConfig(s);case 12:if(a._livePusherContext=a.data.pusher.getPusherContext(),o.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.PUSHER_CONTEXT_PLAY_ENTER,config:s}),a._livePusherContext){n.next=17;break}throw new Error("pusher ctx is null");case 17:a._livePusherContext.start({success:function(){var r=l(c().mark((function r(a){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=4,t.unmuteAudio();case 4:if("singleVideo"===i)return r.next=7,t.unmuteVideo();r.next=7;break;case 7:o.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.PUSHER_CONTEXT_PLAY_SUCCESS,res:a}),r.next=13;break;case 10:throw r.prev=10,r.t0=r.catch(0),r.t0;case 13:case"end":return r.stop()}}),r,null,[[0,10]])})));return function(t){return r.apply(this,arguments)}}(),fail:function(t){throw o.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.PUSHER_CONTEXT_PLAY_FAILED,err:t}),t}}),n.next=24;break;case 20:throw n.prev=20,n.t0=n.catch(2),n.t0;case 24:case"end":return n.stop()}}),n,null,[[2,20]])})))()},_pusherStateChangeHandler:function(t){getApp().globalData.callKit;var e=t.detail.code;switch(t.detail.message,e){case 1001:case 1002:case 1003:this._reportPusherEvent(t);break;case 1004:break;case 1005:case 1006:case 1007:case 1008:this._reportPusherEvent(t);break;case 1018:case 1019:case 1020:case 1031:case 1032:case 1033:case 1034:break;case 1101:case 1102:case 1103:case 1104:case 3001:case 3002:case 3003:case 3004:case 3005:this._reportPusherEvent(t);break;case 4998:case 4999:break;case 5001:this._reportPusherEvent(t),this._tapHungup();break;case-1301:case-1302:case-1303:case-1304:case-1305:case-1306:case-1307:case-1311:this._reportPusherEvent(t)}},_pusherNetStatusHandler:function(t){var e;this.data.currentRoom&&(this.data.currentRoom.pusherNetInfo=null==t||null===(e=t.detail)||void 0===e?void 0:e.info);var r=t.detail.info,a=(r.netQualityLevel,r.netSpeed,r.videoBitrate,r.audioBitrate,r.videoCache),n=r.audioCache;(4<=a||4<=n)&&(this._throttledHandle||(this._throttledHandle=this._throttle((function(){wx.showToast({icon:"none",title:"当前通话您的网络不佳",mask:!0,duration:2e3})}),5e3)),this._throttledHandle())},_pusherErrorHandler:function(t){var r=this,a=t.detail.errCode;t.detail.errMsg;try{switch(getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.LIVE_PUSHER_ERROR,error:t.detail}),a){case 10001:wx.showModal({title:"提示",content:"检测您没有打开摄像头权限，请前往小程序设置打开",showCancel:!1,complete:function(t){t.confirm&&r._tapHungup({reason:"no_camera"})}});break;case 10002:wx.showModal({title:"提示",content:"检测您没有打开麦克风权限，请前往小程序设置打开",showCancel:!1,complete:function(t){t.confirm&&r._tapHungup({reason:"no_mic"})}})}}catch(t){}},_pusherAudioVolumeNotify:function(t){var e=t.detail.volume;e&&this._setPusherConfig({volume:e})},_playerStateChange:function(t){getApp().globalData.callKit;var e=t.detail.code;switch(t.detail.message,e){case 2001:case 2002:case 2003:case 2004:this._reportPlayerEvent(t);break;case 2005:case 2006:case 2007:break;case 2008:case 2009:case 2030:case 2026:this._reportPlayerEvent(t);break;case 2032:case 2033:this._streamPlayStateOn=!0,this._stopStreamPlayCheck(),this._reportPlayerEvent(t);break;case 2101:case 2102:case 2103:case 2104:case 2105:case 2106:case 2107:case 2108:case 3001:case 3002:case 3003:case 3005:case-2301:case-2302:this._reportPlayerEvent(t)}},_playerErrorHandler:function(t){t.detail.errCode,t.detail.errMsg;try{getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.LIVE_PLAYER_ERROR,error:t.detail})}catch(t){}},_playerNetStatus:function(t){var e=this,r=t.detail.info.videoFPS,a=t.detail.info.videoCache,n=(t.detail.info.videoBitrate,t.detail.info.videoGOP),o=t.currentTarget.dataset.userID;0===r&&800<a&&setTimeout(l(c().mark((function t(){return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,e._reportPlayerEvent({detail:{reason:"开始重新拉流",livePlayerId:o,videoGOP:n,vFps:r,vCache:a}}),t.next=4,e._reconnect(o);case 4:e._startStreamPlayCheck(o),e._reportPlayerEvent({detail:{reason:"重新拉流成功",livePlayerId:o,videoGOP:n,vFps:r,vCache:a}}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),e._reportPlayerEvent({detail:{reason:"重新拉流失败"}});case 11:case"end":return t.stop()}}),t,null,[[0,8]])}))));var i=t.currentTarget.id,s=t.detail.info;this.data.currentRoom&&i&&this.data.currentRoom.updatePeerNetInfo(i,s)},_playerAudioVolumeNotify:function(t){},_toggleVideo:function(){var t=this;return l(c().mark((function r(){var a;return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(t.data.currentRoom){r.next=3;break}return r.abrupt("return");case 3:if(a=getApp().globalData.callKit,r.prev=4,!t.data.pusher.enableCamera){r.next=23;break}if(a.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.CLOSE_CAMERA_CLICK}),t._isAndroid)return r.next=12,t._stopPush();r.next=12;break;case 12:return r.next=14,t._setPusherConfig({enableCamera:!1});case 14:return r.next=16,t.data.currentRoom.muteVideo();case 16:if(t._isAndroid)return r.next=21,t._startPush();r.next=21;break;case 21:r.next=29;break;case 23:return a.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.OPEN_CAMERA_CLICK}),r.next=26,t._setPusherConfig({enableCamera:!0});case 26:return r.next=28,t.data.currentRoom.unmuteVideo();case 28:case 29:r.next=34;break;case 31:r.prev=31,r.t0=r.catch(4);case 34:case"end":return r.stop()}}),r,null,[[4,31]])})))()},_toggleAudio:function(){var t=this;return l(c().mark((function r(){var a;return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(t.data.currentRoom){r.next=3;break}return r.abrupt("return");case 3:if(a=getApp().globalData.callKit,r.prev=4,t.data.pusher.enableMic)return a.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.CLOSE_SPEAKER_CLICK}),r.next=9,t._setPusherConfig({enableMic:!1});r.next=14;break;case 9:return r.next=11,t.data.currentRoom.muteAudio();case 11:r.next=20;break;case 14:return a.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.OPEN_SPEAKER_CLICK}),r.next=17,t._setPusherConfig({enableMic:!0});case 17:return r.next=19,t.data.currentRoom.unmuteAudio();case 19:case 20:r.next=25;break;case 22:r.prev=22,r.t0=r.catch(4);case 25:case"end":return r.stop()}}),r,null,[[4,22]])})))()},_switchFrontBackCamera:function(){getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.SWITCH_CAMERA_CLICK});try{this._livePusherContext.switchCamera()}catch(t){}},_handlePusherZooming:function(t){this.setData({pusherZooming:!this.data.pusherZooming})},_handlePlayerZooming:function(t){this.setData({playerZoomingId:t.currentTarget.id,playerZooming:!this.data.playerZooming})},_handleSelfWindowFullscreen:function(){this.setData({selfWindowFullscreen:!this.data.selfWindowFullscreen})},_handlePusherFloat:function(){this.data.pusherFloat&&this.setData({pusherFloat:!this.data.pusherFloat,playerFloat:!this.data.playerFloat})},_handlePlayerFloat:function(){this.data.playerFloat&&this.setData({pusherFloat:!this.data.pusherFloat,playerFloat:!this.data.playerFloat})},_tapMicrophone:function(){var t=this;return l(c().mark((function r(){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t.triggerEvent(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.TAP_MIC,status:!t.data.micOn},{bubbles:!0,composed:!0}),r.next=4,t._toggleAudio();case 4:t.setData({micOn:!t.data.micOn});case 5:case"end":return r.stop()}}),r)})))()},_tapCamera:function(){var t=this;return l(c().mark((function r(){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t.triggerEvent(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.TAP_CAM,status:!t.data.camOn},{bubbles:!0,composed:!0}),r.next=4,t._toggleVideo();case 4:if(t.setData({camOn:!t.data.camOn}),"multi"!==t.properties.mode)return r.abrupt("return");r.next=7;break;case 7:t.data.pusherZooming&&t.setData({pusherZooming:!t.data.pusherZooming});case 8:case"end":return r.stop()}}),r)})))()},_tapAddMember:function(){getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.ADD_MEMBER_CLICK})},_tapHungup:function(){var t,r,a=this,n=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{},o=getApp().globalData.callKit;o.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.HANGUP_CLICK}),(r="joined"!=(null===(t=this.properties.partner)||void 0===t?void 0:t.peerState)?o.data.singleLeaveToast:o.data.multiLeaveToast)?wx.showModal({title:"确认要挂断",content:r,cancelText:"挂断",confirmText:"不挂断",complete:function(t){t.cancel&&a.triggerEvent(e.RTCVIEW_COMPONENT_EVENT.CALL_PAGE_TAPHUNGUP,{reason:n.reason},{bubbles:!0}),t.confirm}}):this.triggerEvent(e.RTCVIEW_COMPONENT_EVENT.CALL_PAGE_TAPHUNGUP,{reason:n.reason},{bubbles:!0})},_tapSwitchToAudio:function(){this.triggerEvent(e.RTCVIEW_COMPONENT_EVENT.SWITCHTO_AUDIO,{},{bubbles:!0})},_tapUrge:function(){var t=getApp().globalData.callKit,r=t.data.businessData,a=t.data.callToast;this.setData({urgeBtnClicked:!0},(function(){t.emit(e.SEND_MESSAGE_TYPE.EVENT,{type:e.EVENT_TYPE.URGE_PEER_CLICK,businessData:r}),a&&wx.showToast({title:a,icon:"none",duration:e.TOAST_SHOW_TIME})}))},_stopPush:function(){var t=this;return l(c().mark((function e(){return c().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t._livePusherContext){e.next=2;break}throw new Error("cur pusher ctx is null");case 2:return e.abrupt("return",new Promise((function(e,r){t._livePusherContext.stop({success:function(t){e(t)},fail:function(t){r(t)}})})));case 3:case"end":return e.stop()}}),e)})))()},_startPush:function(){var t=this;return l(c().mark((function e(){return c().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t._livePusherContext){e.next=2;break}throw new Error("cur pusher ctx is null");case 2:return e.abrupt("return",new Promise((function(e,r){t._livePusherContext.start({success:function(t){e(t)},fail:function(t){r(t)}})})));case 3:case"end":return e.stop()}}),e)})))()},getCallingCtx:function(){return this},_getPlayerCtx:function(t){var e=this.properties.mode,r=t.currentTarget.dataset.userID,a=t.currentTarget.dataset.streamID;if("singleAudio"==e||"singleVideo"==e){var n=this.properties.partner;if(n&&n.stream)return n.stream.playerContext}else if("multi"==e&&this.properties.peersArray){var o=this.properties.peersArray.find((function(t){return t.stream.userID==r&&t.stream.streamID==a}));if(o&&o.stream)return o.stream.playerContext}},_reportPusherEvent:function(t){getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,s({type:e.EVENT_TYPE.LIVE_PUSHER_EVENT},t.detail&&t.detail))},_reportPlayerEvent:function(t){getApp().globalData.callKit.emit(e.SEND_MESSAGE_TYPE.EVENT,s({type:e.EVENT_TYPE.LIVE_PLAYER_EVENT},t.detail&&t.detail))},_startCallTimer:function(){var t=this;this._cleanupCallTimer(),this.data.callTimer=setInterval((function(){var e=t.data.callTimerCount+1,r=(0,a.formatCallTime)(e);t.setData({callTimerCount:e,callTimerCountFormat:r})}),1e3)},_cleanupCallTimer:function(){this.data.callTimer&&clearInterval(this.data.callTimer)},_startCallCountDownTimer:function(){var t=this;this._cleanupCallCountDownTimer(),this.data.countDownCallTimer=setInterval((function(){var e=t.data.countDownCallTimerCount-1,r=(0,a.formatCallTime)(e);t.setData({countDownCallTimerCount:e,countDownCallTimerCountFormat:r}),t.data.countDownCallTimerCount<0&&clearInterval(t.data.countDownCallTimer)}),1e3)},_cleanupCallCountDownTimer:function(){this.data.countDownCallTimer&&clearInterval(this.data.countDownCallTimer)},_reconnect:function(t){var e=this;return l(c().mark((function r(){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e._mutex.runExclusive(l(c().mark((function r(){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(r.prev=0,e._reconnecting)return r.abrupt("return");r.next=4;break;case 4:return e._reconnecting=!0,r.next=7,e._stopPlayer(t);case 7:return r.next=9,e._restartPlayer(t);case 9:e._reconnecting=!1,r.next=15;break;case 12:throw r.prev=12,r.t0=r.catch(0),r.t0;case 15:case"end":return r.stop()}}),r,null,[[0,12]])}))));case 2:return r.abrupt("return",r.sent);case 3:case"end":return r.stop()}}),r)})))()},_stopPlayer:function(t){var e=this;return new Promise((function(r,a){e.livePlayerContext=wx.createLivePlayerContext(t,e),e._streamPlayStateOn=!1,e.livePlayerContext.stop({success:function(){r()},fail:function(){a()}})}))},_restartPlayer:function(t){var e=this;return new Promise((function(r,a){var n=e;setTimeout((function(){n.setData({playerPause:!0},(function(){e.livePlayerContext=null,e.livePlayerContext=wx.createLivePlayerContext(t,e),n.setData({playerPause:!1},(function(){e.livePlayerContext.play({success:function(){r()},fail:function(){a()}})}))}))}),500)}))},_startStreamPlayCheck:function(t){var e=this;this._stopStreamPlayCheck(),this._streamPlayCheckTimer=setInterval(l(c().mark((function r(){return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e._streamPlayStateOn){r.next=11;break}return r.prev=1,r.next=5,e._reconnect(t);case 5:r.next=11;break;case 8:r.prev=8,r.t0=r.catch(1);case 11:case"end":return r.stop()}}),r,null,[[1,8]])}))),3e3)},_stopStreamPlayCheck:function(){this._streamPlayCheckTimer&&(clearInterval(this._streamPlayCheckTimer),this._streamPlayCheckTimer=null)},setUrgeBtn:function(){this.setData({showUrgeBtn:!0},(function(){}))},_throttle:function(t,e){var r,a=0;return function(){for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];var s=this,c=+new Date,u=e-(c-a);u<=0?(a=c,t.apply(s,o),r&&(clearTimeout(r),r=null)):r||(r=setTimeout((function(){a=+new Date,r=null,t.apply(s,o)}),u))}}}});
},{isPage:false,isComponent:true,currentFile:'jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.js'});require("jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.js");