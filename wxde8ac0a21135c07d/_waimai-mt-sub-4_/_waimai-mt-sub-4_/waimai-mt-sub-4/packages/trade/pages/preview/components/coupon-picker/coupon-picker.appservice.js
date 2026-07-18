$gwx69_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_54 || [];
function gz$gwx69_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-title'])
Z([[7],[3,'show']])
Z([3,'preventdefault'])
Z([3,'picker-container'])
Z([[7],[3,'showModal']])
Z([3,'picker-content'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'valid']],[[2,'>'],[[6],[[7],[3,'valid']],[3,'length']],[1,0]]],[[2,'&&'],[[7],[3,'invalid']],[[2,'>'],[[6],[[7],[3,'invalid']],[3,'length']],[1,0]]]],[[2,'&&'],[[7],[3,'expires']],[[2,'>'],[[6],[[7],[3,'expires']],[3,'length']],[1,0]]]])
Z([3,'picker-scroll'])
Z([3,'true'])
Z([[2,'&&'],[[7],[3,'valid']],[[2,'>'],[[6],[[7],[3,'valid']],[3,'length']],[1,0]]])
Z([[9],[[8],'text',[1,'可用代金券']],[[8],'text1',[[2,'+'],[[6],[[7],[3,'valid']],[3,'length']],[1,'张']]]])
Z(z[0])
Z([[7],[3,'valid']])
Z([3,'coupon_view_id'])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'detailObj',[[7],[3,'detailObj']]]],[[8],'disabled',[1,false]]],[[8],'selected',[[2,'==='],[[7],[3,'activeID']],[[6],[[7],[3,'item']],[3,'coupon_view_id']]]]])
Z([3,'coupon'])
Z([[2,'&&'],[[7],[3,'invalid']],[[2,'>'],[[6],[[7],[3,'invalid']],[3,'length']],[1,0]]])
Z([[9],[[8],'text',[1,'不可用代金券']],[[8],'text1',[[2,'+'],[[6],[[7],[3,'invalid']],[3,'length']],[1,'张']]]])
Z(z[0])
Z([[7],[3,'invalid']])
Z(z[13])
Z([[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'requestReason',[1,true]]],[[8],'reasons',[[6],[[7],[3,'invalid']],[[7],[3,'index']]]]],[[8],'reasonKey',[[7],[3,'index']]]],[[8],'disabled',[1,true]]])
Z(z[15])
Z([[2,'&&'],[[7],[3,'expires']],[[2,'>'],[[6],[[7],[3,'expires']],[3,'length']],[1,0]]])
Z([[8],'text',[[2,'+'],[[2,'+'],[1,'无效优惠券（'],[[7],[3,'expiresCount']]],[1,'张）']]])
Z(z[0])
Z([[7],[3,'expires']])
Z(z[13])
Z([[9],[[8],'coupon',[[7],[3,'item']]],[[8],'disabled',[1,true]]])
Z(z[15])
Z([[2,'!'],[[7],[3,'expires']]])
Z([3,''])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_54=true;
var x=['./waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml','../coupon-poi/coupon2.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-title"]=function(e,s,r,gg){
var z=gz$gwx69_XC_54_1()
var b=x[0]+':coupon-title'
r.wxVkey=b
gg.f=$gdc(f_["./waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_54_1()
var l9Z=e_[x[0]].i
_ai(l9Z,x[1],e_,x[0],1,1)
var a0Z=_v()
_(r,a0Z)
if(_oz(z,1,e,s,gg)){a0Z.wxVkey=1
var tA1=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,4,e,s,gg)){eB1.wxVkey=1
}
var bC1=_n('view')
_rz(z,bC1,'class',5,e,s,gg)
var oD1=_v()
_(bC1,oD1)
if(_oz(z,6,e,s,gg)){oD1.wxVkey=1
var xE1=_mz(z,'scroll-view',['class',7,'scrollY',1],[],e,s,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,9,e,s,gg)){oF1.wxVkey=1
var oJ1=_v()
_(oF1,oJ1)
var cK1=_oz(z,11,e,s,gg)
var oL1=_gd(x[0],cK1,e_,d_)
if(oL1){
var lM1=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oJ1.wxXCkey=3
oL1(lM1,lM1,oJ1,gg)
gg.f=cur_globalf
}
else _w(cK1,x[0],4,1113)
var aN1=_v()
_(oF1,aN1)
var tO1=function(bQ1,eP1,oR1,gg){
var oT1=_v()
_(oR1,oT1)
var fU1=_oz(z,15,bQ1,eP1,gg)
var cV1=_gd(x[0],fU1,e_,d_)
if(cV1){
var hW1=_1z(z,14,bQ1,eP1,gg) || {}
var cur_globalf=gg.f
oT1.wxXCkey=3
cV1(hW1,hW1,oT1,gg)
gg.f=cur_globalf
}
else _w(fU1,x[0],4,1215)
return oR1
}
aN1.wxXCkey=2
_2z(z,12,tO1,e,s,gg,aN1,'item','index','coupon_view_id')
}
var fG1=_v()
_(xE1,fG1)
if(_oz(z,16,e,s,gg)){fG1.wxVkey=1
var oX1=_v()
_(fG1,oX1)
var cY1=_oz(z,18,e,s,gg)
var oZ1=_gd(x[0],cY1,e_,d_)
if(oZ1){
var l11=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oX1.wxXCkey=3
oZ1(l11,l11,oX1,gg)
gg.f=cur_globalf
}
else _w(cY1,x[0],4,1441)
var a21=_v()
_(fG1,a21)
var t31=function(b51,e41,o61,gg){
var o81=_v()
_(o61,o81)
var f91=_oz(z,22,b51,e41,gg)
var c01=_gd(x[0],f91,e_,d_)
if(c01){
var hA2=_1z(z,21,b51,e41,gg) || {}
var cur_globalf=gg.f
o81.wxXCkey=3
c01(hA2,hA2,o81,gg)
gg.f=cur_globalf
}
else _w(f91,x[0],4,1548)
return o61
}
a21.wxXCkey=2
_2z(z,19,t31,e,s,gg,a21,'item','index','coupon_view_id')
}
var cH1=_v()
_(xE1,cH1)
if(_oz(z,23,e,s,gg)){cH1.wxVkey=1
var oB2=_v()
_(cH1,oB2)
var cC2=_oz(z,25,e,s,gg)
var oD2=_gd(x[0],cC2,e_,d_)
if(oD2){
var lE2=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oB2.wxXCkey=3
oD2(lE2,lE2,oB2,gg)
gg.f=cur_globalf
}
else _w(cC2,x[0],4,1783)
var aF2=_v()
_(cH1,aF2)
var tG2=function(bI2,eH2,oJ2,gg){
var oL2=_v()
_(oJ2,oL2)
var fM2=_oz(z,29,bI2,eH2,gg)
var cN2=_gd(x[0],fM2,e_,d_)
if(cN2){
var hO2=_1z(z,28,bI2,eH2,gg) || {}
var cur_globalf=gg.f
oL2.wxXCkey=3
cN2(hO2,hO2,oL2,gg)
gg.f=cur_globalf
}
else _w(fM2,x[0],4,1886)
return oJ2
}
aF2.wxXCkey=2
_2z(z,26,tG2,e,s,gg,aF2,'item','index','coupon_view_id')
}
var hI1=_v()
_(xE1,hI1)
if(_oz(z,30,e,s,gg)){hI1.wxVkey=1
}
oF1.wxXCkey=1
fG1.wxXCkey=1
cH1.wxXCkey=1
hI1.wxXCkey=1
_(oD1,xE1)
}
else{oD1.wxVkey=2
}
oD1.wxXCkey=1
oD1.wxXCkey=3
_(tA1,bC1)
eB1.wxXCkey=1
_(a0Z,tA1)
}
a0Z.wxXCkey=1
a0Z.wxXCkey=3
l9Z.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml'] = [$gwx69_XC_54, './waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml'] = $gwx69_XC_54( './waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.js";define("waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../@babel/runtime/helpers/typeof"),e=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),r=e.Component,n=e.getCurrentPages;require("../../../../runtime.js"),require("../../../utils/dataPool.js"),require("../../constants.js"),require("../../../utils/funcKit.js"),require("../../../utils/index.js"),function(){var e={id:316,ids:[316]};e.modules={8915:function(){},7995:function(){},7498:function(e,o,i){var a=i(7914),c=i(334),u=i(4537),s=i(6700);function l(e){return(l="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function f(){f=function(){return t};var t={},e=Object.prototype,r=e.hasOwnProperty,n="function"==typeof Symbol?Symbol:{},o=n.iterator||"@@iterator",i=n.asyncIterator||"@@asyncIterator",a=n.toStringTag||"@@toStringTag";function c(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{c({},"")}catch(t){c=function(t,e,r){return t[e]=r}}function u(t,e,r,n){var o=e&&e.prototype instanceof p?e:p,i=Object.create(o.prototype),a=new L(n||[]);return i._invoke=function(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=x(a,r);if(c){if(c===h)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=s(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===h)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}(t,r,a),i}function s(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}t.wrap=u;var h={};function p(){}function d(){}function v(){}var g={};c(g,o,(function(){return this}));var y=Object.getPrototypeOf,m=y&&y(y(E([])));m&&m!==e&&r.call(m,o)&&(g=m);var w=v.prototype=p.prototype=Object.create(g);function b(t){["next","throw","return"].forEach((function(e){c(t,e,(function(t){return this._invoke(e,t)}))}))}function _(t,e){function n(o,i,a,c){var u=s(t[o],t,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"==l(h)&&r.call(h,"__await")?e.resolve(h.__await).then((function(t){n("next",t,a,c)}),(function(t){n("throw",t,a,c)})):e.resolve(h).then((function(t){f.value=t,a(f)}),(function(t){return n("throw",t,a,c)}))}c(u.arg)}var o;this._invoke=function(t,r){function i(){return new e((function(e,o){n(t,r,e,o)}))}return o=o?o.then(i,i):i()}}function x(t,e){var r=t.iterator[e.method];if(void 0===r){if(e.delegate=null,"throw"===e.method){if(t.iterator.return&&(e.method="return",e.arg=void 0,x(t,e),"throw"===e.method))return h;e.method="throw",e.arg=new TypeError("The iterator does not provide a 'throw' method")}return h}var n=s(r,t.iterator,e.arg);if("throw"===n.type)return e.method="throw",e.arg=n.arg,e.delegate=null,h;var o=n.arg;return o?o.done?(e[t.resultName]=o.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,h):o:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,h)}function O(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function j(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function L(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function E(t){if(t){var e=t[o];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,i=function e(){for(;++n<t.length;)if(r.call(t,n))return e.value=t[n],e.done=!1,e;return e.value=void 0,e.done=!0,e};return i.next=i}}return{next:P}}function P(){return{value:void 0,done:!0}}return d.prototype=v,c(w,"constructor",v),c(v,"constructor",d),d.displayName=c(v,a,"GeneratorFunction"),t.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===d||"GeneratorFunction"===(e.displayName||e.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,v):(t.__proto__=v,c(t,a,"GeneratorFunction")),t.prototype=Object.create(w),t},t.awrap=function(t){return{__await:t}},b(_.prototype),c(_.prototype,i,(function(){return this})),t.AsyncIterator=_,t.async=function(e,r,n,o,i){void 0===i&&(i=Promise);var a=new _(u(e,r,n,o),i);return t.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},b(w),c(w,a,"Generator"),c(w,o,(function(){return this})),c(w,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var e=[];for(var r in t)e.push(r);return e.reverse(),function r(){for(;e.length;){var n=e.pop();if(n in t)return r.value=n,r.done=!1,r}return r.done=!0,r}},t.values=E,L.prototype={constructor:L,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var e in this)"t"===e.charAt(0)&&r.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function n(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=r.call(i,"catchLoc"),u=r.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,h):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),h},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),j(r),h}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;j(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:E(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),h}},t}function h(t,e,r,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void r(t)}c.done?e(u):Promise.resolve(u).then(n,o)}function p(t){return function(){var e=this,r=arguments;return new Promise((function(n,o){var i=t.apply(e,r);function a(t){h(i,n,o,a,c,"next",t)}function c(t){h(i,n,o,a,c,"throw",t)}a(void 0)}))}}function d(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function v(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?d(Object(r),!0).forEach((function(e){g(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):d(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function g(t,e,r){return e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}var y=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};global.mmb.lx.view(t,v({},e))};r({options:{addGlobalClass:!0},properties:{show:Boolean,activeID:String,expires:Array,expiresCount:Number,valid:Array,invalid:Array,title:String},data:{detailObj:{},currItem:{},showModal:!1,isLiuhai:(0,a.Au)()},ready:function(){!function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};global.mmb.lx.view(t,v({},e))}("b_waimai_smdycdgg_mv")},methods:{preventdefault:function(){},changeCoupon:function(){this.setData({show:!1})},toast:function(t){n()[n().length-1].toast(t)},onClickExpireCoupons:function(){var t=this;return p(f().mark((function e(){var r,o,i,a,u,l,h;return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return null==(r=n()[n().length-1])||r.loading(!0),e.prev=2,e.next=5,(0,s.WY)(s.tV.getCouponsList)({status:5,page_index:0,page_size:20});case 5:if(o=e.sent,a=(i=o||{}).coupon_list,u=void 0===a?[]:a,l=i.coupon_total_num,u){e.next=9;break}throw new Error("啊哦, 出错了, 请重试");case 9:u.length>0?t.setData({expires:(0,c.Fe)(u),expiresCount:l}):null==r||r.toast({message:"您的账号没有无效券~"}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(2),h=e.t0.message,null==r||r.toast({message:h});case 16:null==r||r.loading(!1);case 17:case"end":return e.stop()}}),e,null,[[2,12]])})))()},onSelectCoupon:function(t){var e=t.currentTarget.dataset,r=e.couponid||"-1",o=e.coupon||{};this.setData({show:!1,showModal:!1}),u.Z.setInputParam("coupon_view_id",r);var i=n()[n().length-1];null==i||i.updateOrder(),null==i||i.lxBargain("b_waimai_0wycksx6_mc","click",{coupon_id:r}),global.mmb.lx.click("b_waimai_vrme4ew7_mc",v({cid:"c_av0m4wrp",coupon_id:o.coupon_key?o.coupon_key:""},this.getPoiIdParam(o.poi_id,o.poi_id_str)))},onSelectNoUse:function(){this.setData({show:!1}),u.Z.setInputParam("coupon_view_id","-1");var t=n()[n().length-1];null==t||t.updateOrder(),null==t||t.lxBargain("b_waimai_r1mvkraz_mc")},changeDetail:function(t){var e=t.currentTarget.dataset.couponid||"-1",r=this.data.detailObj;r[e]?r[e]=!r[e]:r[e]=!0,this.setData({detailObj:r})},closeModal:function(){y("b_waimai_fwvnux3o_mc"),this.setData({showModal:!1})},changeModal:function(t){var e=t.currentTarget.dataset;y("b_waimai_smdycdgg_mc");var r=e.couponid||"-1",n=this.properties.valid.find((function(t){return t.exchange_info&&t.exchange_info.exchangeViewId===r}));this.setData({currItem:n,showModal:!0})},exchange:function(){var t=this;return p(f().mark((function e(){var r,n,o,i,a,c,l,h,p;return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,y("b_waimai_g68u9i9s_mc",{cid:"c_waimai_myi6i4bt",i_source:2,status:-1}),r=u.Z.globalData||{},n=r.address_info,i=(o=n||{}).longitude,a=void 0===i?0:i,c=o.latitude,l=void 0===c?0:c,e.next=6,(0,s.WY)(s.tV.exchangeCoupon)({exchangeRuleId:t.data.currItem.exchange_info.exchangeViewId,addr_longitude:a,addr_latitude:l,pageType:2});case 6:h=e.sent,t.toast({message:"兑换成功"}),p={currentTarget:{dataset:{couponid:h.coupon_view_id,coupon:t.data.currItem}}},t.onSelectCoupon(p),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),t.toast({message:"系统异常，请重试"});case 15:case"end":return e.stop()}}),e,null,[[0,12]])})))()},getPoiIdParam:function(t,e){var r={};return e?(r.poi_id=e,r):("string"!=typeof t&&"number"!=typeof t||(r.poi_id=-100==t?0:t),r)}}})},5265:function(t){t.exports={}}};var o=require("../../../../runtime.js");o.C(e);var i=function(t){return o(o.s=t)};o.X(0,[6208,4070,3434,5339],(function(){return i(7498),i(8915),i(5265),i(7995)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.js'});require("waimai-mt-sub-4/packages/trade/pages/preview/components/coupon-picker/coupon-picker.js");