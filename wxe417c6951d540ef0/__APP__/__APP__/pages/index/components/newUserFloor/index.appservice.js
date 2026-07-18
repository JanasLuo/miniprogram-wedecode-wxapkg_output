$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFloor']])
Z([3,'home-goods'])
Z([[6],[[7],[3,'floorConfig']],[3,'ruleText']])
Z([[7],[3,'goodsList']])
Z([[6],[[7],[3,'item']],[3,'skuImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./pages/index/components/newUserFloor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',1,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,2,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
var lGE=function(tIE,aHE,eJE,gg){
var oLE=_v()
_(eJE,oLE)
if(_oz(z,4,tIE,aHE,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
return eJE
}
oFE.wxXCkey=2
_2z(z,3,lGE,e,s,gg,oFE,'item','index','')
cEE.wxXCkey=1
_(hCE,oDE)
}
hCE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/newUserFloor/index.wxml'] = [$gwx_XC_26, './pages/index/components/newUserFloor/index.wxml'];else __wxAppCode__['pages/index/components/newUserFloor/index.wxml'] = $gwx_XC_26( './pages/index/components/newUserFloor/index.wxml' );
	;__wxRoute = "pages/index/components/newUserFloor/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/components/newUserFloor/index.js";define("pages/index/components/newUserFloor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault"),r=require("../../../../@babel/runtime/helpers/typeof"),e=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../services/ope"),i=require("../../../../utils/logger"),a=t(require("../../../login/util")),u=t(require("../../../../behaviors/bank"));function c(){c=function(){return t};var t={},e=Object.prototype,n=e.hasOwnProperty,o=Object.defineProperty||function(t,r,e){t[r]=e.value},i="function"==typeof Symbol?Symbol:{},a=i.iterator||"@@iterator",u=i.asyncIterator||"@@asyncIterator",l=i.toStringTag||"@@toStringTag";function s(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{s({},"")}catch(t){s=function(t,r,e){return t[r]=e}}function f(t,r,e,n){var i=r&&r.prototype instanceof v?r:v,a=Object.create(i.prototype),u=new N(n||[]);return o(a,"_invoke",{value:L(t,e,u)}),a}function h(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=f;var d={};function v(){}function p(){}function y(){}var g={};s(g,a,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(F([])));w&&w!==e&&n.call(w,a)&&(g=w);var b=y.prototype=v.prototype=Object.create(g);function k(t){["next","throw","return"].forEach((function(r){s(t,r,(function(t){return this._invoke(r,t)}))}))}function x(t,e){var i;o(this,"_invoke",{value:function(o,a){function u(){return new e((function(i,u){!function o(i,a,u,c){var l=h(t[i],t,a);if("throw"!==l.type){var s=l.arg,f=s.value;return f&&"object"==r(f)&&n.call(f,"__await")?e.resolve(f.__await).then((function(t){o("next",t,u,c)}),(function(t){o("throw",t,u,c)})):e.resolve(f).then((function(t){s.value=t,u(s)}),(function(t){return o("throw",t,u,c)}))}c(l.arg)}(o,a,i,u)}))}return i=i?i.then(u,u):u()}})}function L(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return C()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var u=E(a,e);if(u){if(u===d)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var c=h(t,r,e);if("normal"===c.type){if(n=e.done?"completed":"suspendedYield",c.arg===d)continue;return{value:c.arg,done:e.done}}"throw"===c.type&&(n="completed",e.method="throw",e.arg=c.arg)}}}function E(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,E(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),d;var o=h(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,d;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,d):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,d)}function _(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function O(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function N(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(_,this),this.reset(!0)}function F(t){if(t){var r=t[a];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,o=function r(){for(;++e<t.length;)if(n.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return o.next=o}}return{next:C}}function C(){return{value:void 0,done:!0}}return p.prototype=y,o(b,"constructor",{value:y,configurable:!0}),o(y,"constructor",{value:p,configurable:!0}),p.displayName=s(y,l,"GeneratorFunction"),t.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===p||"GeneratorFunction"===(r.displayName||r.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,s(t,l,"GeneratorFunction")),t.prototype=Object.create(b),t},t.awrap=function(t){return{__await:t}},k(x.prototype),s(x.prototype,u,(function(){return this})),t.AsyncIterator=x,t.async=function(r,e,n,o,i){void 0===i&&(i=Promise);var a=new x(f(r,e,n,o),i);return t.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},k(b),s(b,l,"Generator"),s(b,a,(function(){return this})),s(b,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=F,N.prototype={constructor:N,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(O),!t)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var u=n.call(i,"catchLoc"),c=n.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var o=this.tryEntries[e];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,d):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),d},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),O(e),d}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;O(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:F(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),d}},t}var l,s,f=getApp();Component({behaviors:[u.default],properties:{bankInfo:{type:Array,value:function(){return[]}},firstOrder:Boolean,currBankCode:String},data:{floorConfig:{},goodsList:[],validBankList:[],currBank:"",showFloor:!1},observers:{"bankInfo, BANK_NAME":function(t,r){var e=this,n=[];(null==t?void 0:t.length)>0&&t.forEach((function(t){var o=t||{},i=o.bankCode,a=void 0===i?"":i,u=o.maskBankCardNo,c=void 0===u?"":u,l=o.wxFirstBindIn7Day;if(void 0!==l&&l&&!e.properties.firstOrder){console.warn("------------ newUserFloor BANK_NAME",r);var s=r[a]||"**银行",f=c.substring(c.length-4);n.push({bankCode:a,bankNameText:s,bankShortNos:f})}})),this.setData({validBankList:n})},validBankList:(s=n(c().mark((function t(r){var e,n,o,i;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!((null==r?void 0:r.length)>0)){t.next=8;break}return t.next=3,this.queryFloorData();case 3:e=t.sent,n=e.floor,o=e.goods,i=(null==n?void 0:n.floorTitle)&&(null==o?void 0:o.length)>0,this.setData({showFloor:i});case 8:case"end":return t.stop()}}),t,this)}))),function(t){return s.apply(this,arguments)}),"validBankList, currBankCode":(l=n(c().mark((function t(r,e){var n;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:(null==r?void 0:r.length)>0&&(n=r.find((function(t){return t.bankCode===e}))||r[0],this.setData({currBank:n}));case 1:case"end":return t.stop()}}),t,this)}))),function(t,r){return l.apply(this,arguments)})},methods:{queryFloorData:function(){var t=this;return n(c().mark((function r(){var n,i,a,u;return c().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,(0,o.queryCurrMaterial)(["init_ffkH5_NewUserFirstOrderFloor","init_ffkH5_NewUserFirstOrderFloorGoods"],{channelName:f.globalData.channelName,bankCode:t.data.currBank.bankCode});case 2:return n=r.sent,i=e(n,2),a=i[0],u=i[1],a&&a[0]&&t.setData({floorConfig:Object.assign({},a[0])}),null!=u&&u.length&&t.setData({goodsList:u.slice(0,4)}),r.abrupt("return",{floor:a[0],goods:u});case 9:case"end":return r.stop()}}),r)})))()},showInfoDialog:function(){var t;wx.showModal({title:"规则说明",content:(null===(t=this.data.floorConfig)||void 0===t?void 0:t.ruleText)||"",confirmText:"我知道了",showCancel:!1})},handleClickGood:function(t){var r;console.log(t);var e=((null==t||null===(r=t.currentTarget)||void 0===r?void 0:r.dataset)||{}).item;null!=e&&e.skuLink?a.default.navigateToH5(e.skuLink):(wx.showToast({title:"系统繁忙，请稍后再试"}),(0,i.logger)("ERROR",e,"FFK_HOME_SKU_LINK_ERROR"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/index/components/newUserFloor/index.js'});require("pages/index/components/newUserFloor/index.js");