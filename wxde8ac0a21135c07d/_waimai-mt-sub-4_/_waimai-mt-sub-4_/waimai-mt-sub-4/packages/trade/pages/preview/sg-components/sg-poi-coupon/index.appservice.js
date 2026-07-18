$gwx69_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_62 || [];
function gz$gwx69_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCoupon']])
Z([3,'picker-cash-content'])
Z([[2,'&&'],[[7],[3,'poiCouponList']],[[6],[[7],[3,'poiCouponList']],[3,'length']]])
Z([3,'picker-body picker-coupon'])
Z([3,'picker-scroll cash-coupon-scroll'])
Z([3,'true'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'poiCouponList']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'poi_coupon_info_list']],[[6],[[6],[[7],[3,'item']],[3,'poi_coupon_info_list']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'idx'])
Z([3,'couponItem'])
Z([[6],[[7],[3,'item']],[3,'poi_coupon_info_list']])
Z([[6],[[7],[3,'couponItem']],[3,'id']])
Z([[7],[3,'activeID']])
Z([3,'onSelectCashCoupon'])
Z([[7],[3,'couponItem']])
Z([[6],[[7],[3,'item']],[3,'poi_coupon_valid']])
Z([[7],[3,'idx']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']],[1,4]]])
Z([[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']]]])
Z([1,1])
Z([3,'coupon-cash-result'])
Z([[7],[3,'bottom_tip']])
Z([3,'resutl-content'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']]],[[2,'!'],[[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']]]])
Z([3,''])
Z([3,'result-text'])
Z([[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']],[[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']]])
Z([[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']])
Z([[7],[3,'isIpx']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_62=true;
var x=['./waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_62_1()
var bS6=_v()
_(r,bS6)
if(_oz(z,0,e,s,gg)){bS6.wxVkey=1
var oT6=_n('view')
_rz(z,oT6,'class',1,e,s,gg)
var xU6=_v()
_(oT6,xU6)
if(_oz(z,2,e,s,gg)){xU6.wxVkey=1
var oV6=_n('view')
_rz(z,oV6,'class',3,e,s,gg)
var fW6=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var cX6=_v()
_(fW6,cX6)
var hY6=function(c16,oZ6,o26,gg){
var a46=_v()
_(o26,a46)
if(_oz(z,10,c16,oZ6,gg)){a46.wxVkey=1
var t56=_v()
_(a46,t56)
if(_oz(z,11,c16,oZ6,gg)){t56.wxVkey=1
}
var e66=_v()
_(a46,e66)
var b76=function(x96,o86,o06,gg){
var cB7=_mz(z,'coupon-cash',['activeID',16,'bindonSelectCashCoupon',1,'coupon',2,'couponType',3,'index',4,'noUse',5,'poiCouponValid',6,'tplType',7],[],x96,o86,gg)
_(o06,cB7)
return o06
}
e66.wxXCkey=4
_2z(z,14,b76,c16,oZ6,gg,e66,'couponItem','idx','{{couponItem.id}}')
t56.wxXCkey=1
}
a46.wxXCkey=1
a46.wxXCkey=3
return o26
}
cX6.wxXCkey=4
_2z(z,8,hY6,e,s,gg,cX6,'item','index','{{item.id}}')
_(oV6,fW6)
var hC7=_n('view')
_rz(z,hC7,'class',24,e,s,gg)
var oD7=_v()
_(hC7,oD7)
if(_oz(z,25,e,s,gg)){oD7.wxVkey=1
}
var oF7=_n('view')
_rz(z,oF7,'class',26,e,s,gg)
var lG7=_v()
_(oF7,lG7)
if(_oz(z,27,e,s,gg)){lG7.wxVkey=1
}
else{lG7.wxVkey=2
var aH7=_n('view')
_rz(z,aH7,'class',29,e,s,gg)
var tI7=_v()
_(aH7,tI7)
if(_oz(z,30,e,s,gg)){tI7.wxVkey=1
}
var eJ7=_v()
_(aH7,eJ7)
if(_oz(z,31,e,s,gg)){eJ7.wxVkey=1
}
var bK7=_v()
_(aH7,bK7)
if(_oz(z,32,e,s,gg)){bK7.wxVkey=1
}
tI7.wxXCkey=1
eJ7.wxXCkey=1
bK7.wxXCkey=1
_(lG7,aH7)
}
lG7.wxXCkey=1
_(hC7,oF7)
var cE7=_v()
_(hC7,cE7)
if(_oz(z,33,e,s,gg)){cE7.wxVkey=1
}
oD7.wxXCkey=1
cE7.wxXCkey=1
_(oV6,hC7)
_(xU6,oV6)
}
else{xU6.wxVkey=2
}
xU6.wxXCkey=1
xU6.wxXCkey=3
_(bS6,oT6)
}
bS6.wxXCkey=1
bS6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.wxml'] = [$gwx69_XC_62, './waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.wxml'] = $gwx69_XC_62( './waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.js";define("waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../@babel/runtime/helpers/typeof"),o=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),e=o.Component,n=o.wx,r=o.getCurrentPages;require("../../../../runtime.js"),require("../sg-tool.js"),function(){var o={id:6243,ids:[6243]};o.modules={5981:function(){},9563:function(){},452:function(o,i,a){var u=a(7996);function c(o){return(c="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(o){return t(o)}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":t(o)})(o)}function s(t,o){return function(t){if(Array.isArray(t))return t}(t)||function(t,o){var e=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=e){var n,r,i=[],a=!0,u=!1;try{for(e=e.call(t);!(a=(n=e.next()).done)&&(i.push(n.value),!o||i.length!==o);a=!0);}catch(t){u=!0,r=t}finally{try{a||null==e.return||e.return()}finally{if(u)throw r}}return i}}(t,o)||p(t,o)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function l(t){return function(t){if(Array.isArray(t))return f(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||p(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(t,o){if(t){if("string"==typeof t)return f(t,o);var e=Object.prototype.toString.call(t).slice(8,-1);return"Object"===e&&t.constructor&&(e=t.constructor.name),"Map"===e||"Set"===e?Array.from(t):"Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?f(t,o):void 0}}function f(t,o){(null==o||o>t.length)&&(o=t.length);for(var e=0,n=new Array(o);e<o;e++)n[e]=t[e];return n}function d(){d=function(){return t};var t={},o=Object.prototype,e=o.hasOwnProperty,n="function"==typeof Symbol?Symbol:{},r=n.iterator||"@@iterator",i=n.asyncIterator||"@@asyncIterator",a=n.toStringTag||"@@toStringTag";function u(t,o,e){return Object.defineProperty(t,o,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[o]}try{u({},"")}catch(t){u=function(t,o,e){return t[o]=e}}function s(t,o,e,n){var r=o&&o.prototype instanceof f?o:f,i=Object.create(r.prototype),a=new P(n||[]);return i._invoke=function(t,o,e){var n="suspendedStart";return function(r,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===r)throw i;return{value:void 0,done:!0}}for(e.method=r,e.arg=i;;){var a=e.delegate;if(a){var u=C(a,e);if(u){if(u===p)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var c=l(t,o,e);if("normal"===c.type){if(n=e.done?"completed":"suspendedYield",c.arg===p)continue;return{value:c.arg,done:e.done}}"throw"===c.type&&(n="completed",e.method="throw",e.arg=c.arg)}}}(t,e,a),i}function l(t,o,e){try{return{type:"normal",arg:t.call(o,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=s;var p={};function f(){}function h(){}function v(){}var y={};u(y,r,(function(){return this}));var _=Object.getPrototypeOf,g=_&&_(_(L([])));g&&g!==o&&e.call(g,r)&&(y=g);var m=v.prototype=f.prototype=Object.create(y);function w(t){["next","throw","return"].forEach((function(o){u(t,o,(function(t){return this._invoke(o,t)}))}))}function b(t,o){function n(r,i,a,u){var s=l(t[r],t,i);if("throw"!==s.type){var p=s.arg,f=p.value;return f&&"object"==c(f)&&e.call(f,"__await")?o.resolve(f.__await).then((function(t){n("next",t,a,u)}),(function(t){n("throw",t,a,u)})):o.resolve(f).then((function(t){p.value=t,a(p)}),(function(t){return n("throw",t,a,u)}))}u(s.arg)}var r;this._invoke=function(t,e){function i(){return new o((function(o,r){n(t,e,o,r)}))}return r=r?r.then(i,i):i()}}function C(t,o){var e=t.iterator[o.method];if(void 0===e){if(o.delegate=null,"throw"===o.method){if(t.iterator.return&&(o.method="return",o.arg=void 0,C(t,o),"throw"===o.method))return p;o.method="throw",o.arg=new TypeError("The iterator does not provide a 'throw' method")}return p}var n=l(e,t.iterator,o.arg);if("throw"===n.type)return o.method="throw",o.arg=n.arg,o.delegate=null,p;var r=n.arg;return r?r.done?(o[t.resultName]=r.value,o.next=t.nextLoc,"return"!==o.method&&(o.method="next",o.arg=void 0),o.delegate=null,p):r:(o.method="throw",o.arg=new TypeError("iterator result is not an object"),o.delegate=null,p)}function S(t){var o={tryLoc:t[0]};1 in t&&(o.catchLoc=t[1]),2 in t&&(o.finallyLoc=t[2],o.afterLoc=t[3]),this.tryEntries.push(o)}function x(t){var o=t.completion||{};o.type="normal",delete o.arg,t.completion=o}function P(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(S,this),this.reset(!0)}function L(t){if(t){var o=t[r];if(o)return o.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,i=function o(){for(;++n<t.length;)if(e.call(t,n))return o.value=t[n],o.done=!1,o;return o.value=void 0,o.done=!0,o};return i.next=i}}return{next:k}}function k(){return{value:void 0,done:!0}}return h.prototype=v,u(m,"constructor",v),u(v,"constructor",h),h.displayName=u(v,a,"GeneratorFunction"),t.isGeneratorFunction=function(t){var o="function"==typeof t&&t.constructor;return!!o&&(o===h||"GeneratorFunction"===(o.displayName||o.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,v):(t.__proto__=v,u(t,a,"GeneratorFunction")),t.prototype=Object.create(m),t},t.awrap=function(t){return{__await:t}},w(b.prototype),u(b.prototype,i,(function(){return this})),t.AsyncIterator=b,t.async=function(o,e,n,r,i){void 0===i&&(i=Promise);var a=new b(s(o,e,n,r),i);return t.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},w(m),u(m,a,"Generator"),u(m,r,(function(){return this})),u(m,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var o=[];for(var e in t)o.push(e);return o.reverse(),function e(){for(;o.length;){var n=o.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},t.values=L,P.prototype={constructor:P,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(x),!t)for(var o in this)"t"===o.charAt(0)&&e.call(this,o)&&!isNaN(+o.slice(1))&&(this[o]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var o=this;function n(e,n){return a.type="throw",a.arg=t,o.next=e,n&&(o.method="next",o.arg=void 0),!!n}for(var r=this.tryEntries.length-1;r>=0;--r){var i=this.tryEntries[r],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var u=e.call(i,"catchLoc"),c=e.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,o){for(var n=this.tryEntries.length-1;n>=0;--n){var r=this.tryEntries[n];if(r.tryLoc<=this.prev&&e.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var i=r;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=o&&o<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=o,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,o){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&o&&(this.next=o),p},finish:function(t){for(var o=this.tryEntries.length-1;o>=0;--o){var e=this.tryEntries[o];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),x(e),p}},catch:function(t){for(var o=this.tryEntries.length-1;o>=0;--o){var e=this.tryEntries[o];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var r=n.arg;x(e)}return r}}throw new Error("illegal catch attempt")},delegateYield:function(t,o,e){return this.delegate={iterator:L(t),resultName:o,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},t}function h(t,o,e,n,r,i,a){try{var u=t[i](a),c=u.value}catch(t){return void e(t)}u.done?o(c):Promise.resolve(c).then(n,r)}function v(t){return function(){var o=this,e=arguments;return new Promise((function(n,r){var i=t.apply(o,e);function a(t){h(i,n,r,a,u,"next",t)}function u(t){h(i,n,r,a,u,"throw",t)}a(void 0)}))}}var y,_,g,m=a(3644),w=m.formatTime,b=m.splitFloat,C={properties:{updatePoiCouponParams:{type:Object,value:{}},poiCouponParams:{type:Object,value:{}},poiCouponInfo:{type:Object,value:{}}},data:{poiHasSelected:{},isIpx:/iPhone X/.test(n.getSystemInfoSync().model),showCoupon:!1},attached:function(){(0,u.reportRaptor)("sg-poicoupon-count"),this.getCouponList()},methods:(y={toast:function(t){r()[r().length-1].toast(t)},loading:function(t){r()[r().length-1].loading(t)},updateCashCoupon:function(){var t=arguments,o=this;return v(d().mark((function e(){var n,r,i,a,c,s,l,p,f,h,v,y,_,g,m;return d().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.length>0&&void 0!==t[0]?t[0]:{},r=n.coupon,i=n.type,a=n.operate,e.prev=1,c=o.selectProductCoupon,3===i&&("add"===a&&(c[r.type]?-1===c[r.type].indexOf(r.poicoupon_view_id)&&c[r.type].push(r.poicoupon_view_id):c[r.type]=[r.poicoupon_view_id]),"remove"===a&&c[r.type]&&(s=c[r.type].indexOf(r.poicoupon_view_id))>-1&&c[r.type].splice(s,1)),1===i&&("add"===a&&(o.poicoupon_view_id=r.poicoupon_view_id),"remove"===a&&(o.poicoupon_view_id=null)),l=o.data.updatePoiCouponParams,p=l.upDateInputString,f=l.validPoiCouponInputString,console.log("当前选择的劵参数:",o.poicoupon_view_id,c),console.log("当前选择的劵参数:upDateInputString",p),console.log("当前选择的劵参数:validPoiCouponInputString",f),h=o.order_call_back_info?o.order_call_back_info.preview_order_callback_info:"",v=o.order_call_back_info?o.order_call_back_info.activity_info_for_coupon:"",e.next=13,u.getAppGlobalSg.shangouAPI.poiCouponsUpdate({upDateInputString:JSON.stringify(Object.assign({},p,{callback_info:o.order_call_back_info,preview_order_callback_info:h,poicoupon_view_id:o.poicoupon_view_id,selected_coupons:o.turnSelectProductCouponList(c)})),validPoiCouponInputString:JSON.stringify(Object.assign({},f,{activity_info_for_coupon:v,preview_order_callback_info:h}))});case 13:y=e.sent,_=y.poi_coupon_groups,g=y.callback_info,m=y.bottom_tip,o.order_call_back_info=g,console.log("更新状态order_call_back_info",o.order_call_back_info),o.poiCashCoupon=y,o.setData({poiCouponList:o.handleCouponCashData(_,"refresh"),bottom_tip:m||"",activeID:o.poicoupon_view_id}),e.next=25;break;case 21:e.prev=21,e.t0=e.catch(1),(0,u.addSgError)("闪购商家劵选择错误","错误详情: ".concat(JSON.stringify(e.t0)),!0,"warn"),console.log("error",e.t0);case 25:case"end":return e.stop()}}),e,null,[[1,21]])})))()},turnSelectProductCouponList:function(t){var o=[];return Object.keys(t||{}).forEach((function(e){o.push({coupon_view_id_list:t[e],type:e})})),o},onCloseSgPoiCouponModal:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"close",o=this.poicoupon_view_id,e={poicoupon_view_id:o&&"0"!==o&&"-1"!==o?o:"-1",selectProductCouponList:this.turnSelectProductCouponList(this.selectProductCoupon),order_call_back_info:Object.assign({},this.order_call_back_info,{activity_callback_info:this.order_call_back_info.activity_info_for_coupon})};console.log("==========>>>>>",e),this.triggerEvent("onCloseSgPoiCouponModal",{from:t,params:"close"===t?null:e})},onCloseByUseCoupon:function(){this.onCloseSgPoiCouponModal("use-coupon")},onSelectCashCoupon:function(t){var o=t.detail;this.updateCashCoupon(o)},getCouponList:function(){var t=this;return v(d().mark((function o(){var e,n,r,i,a,c;return d().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return t.loading(!0),o.prev=1,u.reportRaptor&&(0,u.reportRaptor)("sg-couponpage-loading"),o.next=5,u.getAppGlobalSg.shangouAPI.getUserPoiCoupon(t.data.poiCouponParams);case 5:e=o.sent,Array.isArray(e)?t.setData({poiCouponList:t.handleCouponCashData(e,"get"),showCoupon:!0}):(n=e.poi_coupon_groups,r=void 0===n?[]:n,i=e.bottom_tip,a=void 0===i?"":i,t.setData({poiCouponList:t.handleCouponCashData(r,"get"),bottom_tip:a,showCoupon:!0})),u.reportRaptor&&(0,u.reportRaptor)("sg-couponpage-popup"),t.poicoupon_view_id=t.data.poiCouponInfo.selected_coupon_view_id,t.setData({activeID:t.poicoupon_view_id}),t.order_call_back_info=t.data.updatePoiCouponParams.upDateInputString.callback_info,console.log("初始状态order_call_back_info",t.order_call_back_info),o.next=23;break;case 14:o.prev=14,o.t0=o.catch(1),console.log(o.t0),c=o.t0.message,u.reportRaptor&&(0,u.reportRaptor)("sg-couponpage-exp-encountered"),t.toast({message:c}),t.triggerEvent("onCloseSgPoiCouponModal",{from:"close"}),t.loading(!1),o.t0&&1===o.t0.code?(0,u.addSgError)("闪购商家劵无可用券","错误详情: ".concat(JSON.stringify(o.t0)),!0,"warn"):(0,u.addSgError)("闪购商家劵获取错误","错误详情: ".concat(JSON.stringify(o.t0)),!0,"error");case 23:t.loading(!1);case 24:case"end":return o.stop()}}),o,null,[[1,14]])})))()},handleCouponCashData:function(t,o){var e=this,n=null;this.selectProductCouponListLen=0;var r=!1;return t.forEach((function(t){var i=t.poi_coupon_info_list,a=t.poi_coupon_valid,u=t.is_open_sg_mutil_goods_gray_switch,c=t.open_sg_mutil_goods_gray_switch;e.processPoiCoupon(i,a,o);var s=null;switch("get"===o&&(r=u),"refresh"===o&&(r=c),a){case 1:s="可用店铺券";break;case 3:s="可用商品券";break;case 2:case 4:var p;s="不可用代金券",i.forEach((function(t){t.poicoupon_view_id===e.poicoupon_view_id&&(e.poicoupon_view_id=null,e.toast({message:"选择商品券后，导致店铺券不满足使用门槛，已取消店铺券勾选"}))})),n?((p=n).push.apply(p,l(i)),t.poi_coupon_info_list=n):(n=i,t.poi_coupon_info_list=[])}Object.assign(t,{title:s})})),console.log("========>>>>>>1",this.selectProductCoupon),this.setData({openProductCouponMutil:r,"poiHasSelected.poiCoupon":this.poicoupon_view_id&&"0"!==this.poicoupon_view_id&&"-1"!==this.poicoupon_view_id?1:0,"poiHasSelected.productCoupon":this.selectProductCouponListLen}),console.log("========>>>>>>",t),t},copyProductCoupon:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0;return Object.keys(o).forEach((function(e){t[e]=o[e]?l(o[e]):[]})),t},processPoiCoupon:function(t,o,e){var n=this,r=0,i={};return t.forEach((function(t){if(t.selected_coupon&&3===o){console.log("=======FFFF");var e=t.type,a=t.poicoupon_view_id;i[e]?i[e].indexOf(a)<=-1&&i[e].push(a):i[e]=[a],r+=1}t.discount=n.handleDisCountNum(t.discount),t.money=n.handleDisCountNum(t.money),t.deadline=w(t.deadline)})),3===o&&(this.selectProductCoupon=i,this.selectProductCouponListLen=r),t},handleDisCountNum:function(t){var o=s(b(t),2);return{zs:o[0],xs:o[1]}}},_="handleDisCountNum",g=function(t){var o=s(b(t),2);return{zs:o[0],xs:o[1]}},_ in y?Object.defineProperty(y,_,{value:g,enumerable:!0,configurable:!0,writable:!0}):y[_]=g,y)};e(C)},3644:function(t){var o=function(t){return"00".concat(t).slice(-2)},e={yyyy:function(t){return t.getFullYear()},MM:function(t){return o(t.getMonth()+1)},dd:function(t){return o(t.getDate())},hh:function(t){return o(t.getHours())},mm:function(t){return o(t.getMinutes())},ss:function(t){return o(t.getSeconds())}},n=/(?:yyyy|MM|dd|hh|mm|ss)/g;t.exports={formatTime:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd hh:mm:ss";t=t>1e12?t:1e3*t;var r=new Date(t);return o.replace(n,(function(t){return e[t](r)}))},splitFloat:function(t){var o="".concat(t),e=o.split(".");return e.length>1?[e[0],".".concat(e[1])]:[o,""]}}},8714:function(t){t.exports={}}};var i=require("../../../../runtime.js");i.C(o);var a=function(t){return i(i.s=t)};i.X(0,[5868],(function(){return a(452),a(5981),a(8714),a(9563)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.js'});require("waimai-mt-sub-4/packages/trade/pages/preview/sg-components/sg-poi-coupon/index.js");