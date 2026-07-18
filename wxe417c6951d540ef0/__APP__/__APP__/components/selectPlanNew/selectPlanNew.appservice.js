$gwx_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];
function gz$gwx_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'plans-pop '],[[7],[3,'transPanel']]])
Z([[7],[3,'subTitle']])
Z([[6],[[7],[3,'selectedPlan']],[3,'tradeStartAmtRemind']])
Z([[2,'>'],[[6],[[7],[3,'selectedPlan']],[3,'planNum']],[1,1]])
Z([[7],[3,'plans']])
Z([3,'index'])
Z([3,'handleClickPlan'])
Z([a,[3,'plan-item qidian-imp '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'planNum']],[[6],[[7],[3,'selectedPlan']],[3,'planNum']]],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'plans']],[3,'length']],[1,3]],[1,'three'],[1,'']]])
Z([[2,'+'],[1,'BHKchannelPage|installment_'],[[6],[[7],[3,'item']],[3,'planNum']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'bubText']])
Z([[2,'&&'],[[6],[[7],[3,'selectedPlan']],[3,'activities']],[[6],[[6],[[7],[3,'selectedPlan']],[3,'activities']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'selectedPlan']],[3,'activities']],[[6],[[6],[[7],[3,'selectedPlan']],[3,'activities']],[3,'length']]])
Z([[6],[[7],[3,'selectedPlan']],[3,'activities']])
Z([1,false])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'selectedPlan']],[3,'discount']],[[7],[3,'undefind']]],[[2,'<'],[[6],[[7],[3,'selectedPlan']],[3,'discount']],[1,100]]])
Z([3,'bottom-description'])
Z([[2,'==='],[[6],[[7],[3,'selectedPlan']],[3,'planNum']],[1,1]])
Z([[6],[[7],[3,'selectedPlan']],[3,'annualPlanRateDesc']])
Z([[6],[[7],[3,'selectedPlan']],[3,'planRateDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_9=true;
var x=['./components/selectPlanNew/selectPlanNew.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_9_1()
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',1,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,2,e,s,gg)){aJC.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){aJC.wxVkey=2
}
else{aJC.wxVkey=3
var oNC=_v()
_(aJC,oNC)
if(_oz(z,4,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
}
var xOC=_v()
_(lIC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_mz(z,'view',['bind:tap',7,'class',1,'data-cls',2,'data-item',3],[],cRC,fQC,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,11,cRC,fQC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=2
_2z(z,5,oPC,e,s,gg,xOC,'item','index','index')
var tKC=_v()
_(lIC,tKC)
if(_oz(z,12,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(lIC,eLC)
if(_oz(z,13,e,s,gg)){eLC.wxVkey=1
var lWC=_mz(z,'activity-list',['list',14,'showButton',1],[],e,s,gg)
_(eLC,lWC)
}
var bMC=_v()
_(lIC,bMC)
if(_oz(z,16,e,s,gg)){bMC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',17,e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,18,e,s,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
if(_oz(z,19,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
else{tYC.wxVkey=2
var b1C=_v()
_(tYC,b1C)
if(_oz(z,20,e,s,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
}
tYC.wxXCkey=1
_(bMC,aXC)
}
else{bMC.wxVkey=2
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
eLC.wxXCkey=3
bMC.wxXCkey=1
_(oHC,lIC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/selectPlanNew/selectPlanNew.wxml'] = [$gwx_XC_9, './components/selectPlanNew/selectPlanNew.wxml'];else __wxAppCode__['components/selectPlanNew/selectPlanNew.wxml'] = $gwx_XC_9( './components/selectPlanNew/selectPlanNew.wxml' );
	;__wxRoute = "components/selectPlanNew/selectPlanNew";__wxRouteBegin = true;__wxAppCurrentFile__="components/selectPlanNew/selectPlanNew.js";define("components/selectPlanNew/selectPlanNew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../behaviors/receiveEquityBehavior"),n=require("../../utils/configHttp");function o(){o=function(){return e};var e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",s=a.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function h(t,e,r,n){var o=e&&e.prototype instanceof v?e:v,a=Object.create(o.prototype),c=new N(n||[]);return i(a,"_invoke",{value:P(t,r,c)}),a}function f(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var p={};function v(){}function d(){}function y(){}var g={};l(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(T([])));w&&w!==r&&n.call(w,c)&&(g=w);var b=y.prototype=v.prototype=Object.create(g);function x(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function E(e,r){var o;i(this,"_invoke",{value:function(i,a){function c(){return new r((function(o,c){!function o(i,a,c,u){var s=f(e[i],e,a);if("throw"!==s.type){var l=s.arg,h=l.value;return h&&"object"==t(h)&&n.call(h,"__await")?r.resolve(h.__await).then((function(t){o("next",t,c,u)}),(function(t){o("throw",t,c,u)})):r.resolve(h).then((function(t){l.value=t,c(l)}),(function(t){return o("throw",t,c,u)}))}u(s.arg)}(i,a,o,c)}))}return o=o?o.then(c,c):c()}})}function P(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return _()}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=L(a,r);if(c){if(c===p)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=f(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function L(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,L(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),p;var o=f(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,p;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,p):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,p)}function k(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function S(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function N(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(k,this),this.reset(!0)}function T(t){if(t){var e=t[c];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var r=-1,o=function e(){for(;++r<t.length;)if(n.call(t,r))return e.value=t[r],e.done=!1,e;return e.value=void 0,e.done=!0,e};return o.next=o}}return{next:_}}function _(){return{value:void 0,done:!0}}return d.prototype=y,i(b,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:d,configurable:!0}),d.displayName=l(y,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===d||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,l(t,s,"GeneratorFunction")),t.prototype=Object.create(b),t},e.awrap=function(t){return{__await:t}},x(E.prototype),l(E.prototype,u,(function(){return this})),e.AsyncIterator=E,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new E(h(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(b),l(b,s,"Generator"),l(b,c,(function(){return this})),l(b,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=T,N.prototype={constructor:N,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(S),!t)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function r(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var c=n.call(i,"catchLoc"),u=n.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),p},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),S(r),p}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;S(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:T(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),p}},e}Component({behaviors:[r.receiveEquityBehavior],properties:{show:{type:Boolean,value:!0},title:{type:String,value:"选择自动分期数"},subTitle:{type:String,value:""},buttonText:{type:String,value:"下一步"},plans:{type:Array,value:[]},clsT1:{type:String,value:""},channelName:{type:String}},data:{selected:"",selectedPlan:{},setPlanStatus:!1},observers:{plans:function(){this.setSelectedPlan()},show:function(t){var e=this;t&&(setTimeout((function(){e.triggerTransition()}),0),this.setSelectedPlan())}},methods:{setSelectedPlan:function(){var t=this.getPlanByCondition((function(t){return t.selected}))||this.getPlanByCondition((function(t){return t.recommended}))||{};this.setData({selected:t.planNum||"",selectedPlan:t})},hasEquityToReceive:function(t){var e=t.activities;if(!e||Array.isArray(e)&&e.length<1)return!1;var r=[];return e.forEach((function(t){t.received||r.push(t)})),!!r.length},getPlanByCondition:function(t){return this.properties.plans.find((function(e){return t(e)}))||{}},handleClickBtn:function(){var t=this;return e(o().mark((function e(){var r;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.triggerTransition(),t.data.selected===t.data.selectedPlan.planNum){e.next=13;break}return e.prev=2,e.next=5,t.confirmPlanSet();case 5:return r=e.sent,t.setData({setPlanStatus:r}),e.next=9,t.receiveEquity(t.data.selectedPlan);case 9:e.next=13;break;case 11:e.prev=11,e.t0=e.catch(2);case 13:t.triggerEvent("planSet",{selectedPlan:t.data.selectedPlan});case 14:case"end":return e.stop()}}),e,null,[[2,11]])})))()},handleClickPlan:function(t){var e,r,n=null==t||null===(e=t.currentTarget)||void 0===e||null===(r=e.dataset)||void 0===r?void 0:r.item;this.setData({selectedPlan:n})},triggerTransition:function(){console.log("triggerTransition"),"all-transition mark-show"==this.data.transMark?this.setData({transMark:"all-transition",transPanel:"all-transition"}):this.setData({transMark:"all-transition mark-show",transPanel:"all-transition panel-show"})},closePlanNums:function(){"all-transition"==this.data.transMark&&this.triggerEvent("closePlanNums")},confirmPlanSet:function(){var t=this;return new Promise((function(e){wx.showLoading(),(0,n.request)(n.api.ffkChangeFq,{planNum:String(t.data.selectedPlan.planNum),channelName:t.properties.channelName||""},{isLogin:!0},{success:function(r){var n;"00000"===(null==r||null===(n=r.resultData)||void 0===n?void 0:n.code)?(t.toast("已设置为分".concat(t.data.selectedPlan.planNum,"期")),e(!0)):(t.toast("分期设置失败，请稍后再试"),e(!1))},fail:function(){t.toast("分期设置失败，请稍后再试"),e(!1)},complete:function(){wx.hideLoading()}})}))},receiveEquity:function(t){var r=this;return e(o().mark((function e(){var n,i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.activities,i=[],n&&!(Array.isArray(n)&&n.length<1)){e.next=4;break}return e.abrupt("return");case 4:return n.length&&n.forEach((function(t){t.received||i.push(t)})),e.prev=5,e.next=8,Promise.all(i.map((function(t){return r.mixinReceiveAward(t)})));case 8:return e.abrupt("return",e.sent);case 11:return e.prev=11,e.t0=e.catch(5),console.error(e.t0),logger("ERROR",{desc:"权益领取失败",error:e.t0},"FFK_ACT_RECEIVE_ERROR"),e.abrupt("return");case 16:case"end":return e.stop()}}),e,null,[[5,11]])})))()},toast:function(t,e){wx.showToast({title:t||"失败",icon:e||"none"})}}});
},{isPage:false,isComponent:true,currentFile:'components/selectPlanNew/selectPlanNew.js'});require("components/selectPlanNew/selectPlanNew.js");