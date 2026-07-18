$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapCallPageHungup'])
Z([3,'onCallingPageDetached'])
Z([3,'onTapInvitePageAccept'])
Z([3,'onTapInvitePageReject'])
Z([3,'onInvitePageTimeout'])
Z([3,'onInvitePageDetached'])
Z([3,'onSwitchToAudio'])
Z([3,'ToastComponent'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z([[7],[3,'avatar']])
Z([3,'InviteComponent'])
Z([[7],[3,'inviteInfos']])
Z([[7],[3,'invitee']])
Z([[7],[3,'mode']])
Z([[7],[3,'users']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z(z[9])
Z([3,'CallComponent'])
Z(z[13])
Z([[7],[3,'name']])
Z([[7],[3,'options']])
Z([[7],[3,'peersArray']])
Z([[7],[3,'peersNum']])
Z([[7],[3,'theme']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[31])
Z([[7],[3,'isPartnerJoined']])
Z(z[13])
Z(z[33])
Z(z[34])
Z([[7],[3,'partner']])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[31])
Z(z[41])
Z(z[13])
Z(z[33])
Z(z[34])
Z(z[45])
Z(z[35])
Z(z[36])
Z(z[37])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var eTB=_mz(z,'view',['bind:call-page-taphungup',0,'bind:calling-page-detached',1,'bind:invite-page-tapaccept',1,'bind:invite-page-tapreject',2,'bind:invite-page-timeout',3,'bind:inviting-page-detached',4,'bind:switchto-audio',5],[],e,s,gg)
var h1B=_n('toast')
_rz(z,h1B,'id',7,e,s,gg)
_(eTB,h1B)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,8,e,s,gg)){bUB.wxVkey=1
var o2B=_mz(z,'invite',['avatar',9,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(bUB,o2B)
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,15,e,s,gg)){oVB.wxVkey=1
var c3B=_mz(z,'invite',['avatar',16,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(oVB,c3B)
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,22,e,s,gg)){xWB.wxVkey=1
var o4B=_mz(z,'invite',['avatar',23,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(xWB,o4B)
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,29,e,s,gg)){oXB.wxVkey=1
var l5B=_mz(z,'call',['avatar',30,'id',1,'mode',2,'name',3,'options',4,'peersArray',5,'peersNum',6,'theme',7],[],e,s,gg)
_(oXB,l5B)
}
var fYB=_v()
_(eTB,fYB)
if(_oz(z,38,e,s,gg)){fYB.wxVkey=1
var a6B=_mz(z,'call',['avatar',39,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(fYB,a6B)
}
var cZB=_v()
_(eTB,cZB)
if(_oz(z,49,e,s,gg)){cZB.wxVkey=1
var t7B=_mz(z,'call',['avatar',50,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(cZB,t7B)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
cZB.wxXCkey=3
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = [$gwx6_XC_3, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = $gwx6_XC_3( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml' );
	;__wxRoute = "jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview";__wxRouteBegin = true;__wxAppCurrentFile__="jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.js";define("jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../jdrtcCallKit/@babel/runtime/helpers/Objectvalues");var t=require("../../../../jdrtcCallKit/@babel/runtime/helpers/typeof");function e(n){return(e="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(n)}var n=require("./_constants"),r=require("./_peers"),a=require("./_util");function o(){o=function(){return n};var t,n={},r=Object.prototype,a=r.hasOwnProperty,i=Object.defineProperty||function(t,e,n){t[e]=n.value},c="function"==typeof Symbol?Symbol:{},s=c.iterator||"@@iterator",E=c.asyncIterator||"@@asyncIterator",l=c.toStringTag||"@@toStringTag";function u(t,e,n){return Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{u({},"")}catch(t){u=function(t,e,n){return t[e]=n}}function d(e,n,r,a){var o,c,s,E,l=n&&n.prototype instanceof _?n:_,u=Object.create(l.prototype),d=new V(a||[]);return i(u,"_invoke",{value:(o=e,c=r,s=d,E=h,function(e,n){if(E===T)throw new Error("Generator is already running");if(E===f){if("throw"===e)throw n;return{value:t,done:!0}}for(s.method=e,s.arg=n;;){var r=s.delegate;if(r){var a=C(r,s);if(a){if(a===m)continue;return a}}if("next"===s.method)s.sent=s._sent=s.arg;else if("throw"===s.method){if(E===h)throw E=f,s.arg;s.dispatchException(s.arg)}else"return"===s.method&&s.abrupt("return",s.arg);E=T;var i=p(o,c,s);if("normal"===i.type){if(E=s.done?f:v,i.arg===m)continue;return{value:i.arg,done:s.done}}"throw"===i.type&&(E=f,s.method="throw",s.arg=i.arg)}})}),u}function p(t,e,n){try{return{type:"normal",arg:t.call(e,n)}}catch(t){return{type:"throw",arg:t}}}n.wrap=d;var h="suspendedStart",v="suspendedYield",T="executing",f="completed",m={};function _(){}function N(){}function g(){}var A={};u(A,s,(function(){return this}));var D=Object.getPrototypeOf,S=D&&D(D(w([])));S&&S!==r&&a.call(S,s)&&(A=S);var y=g.prototype=_.prototype=Object.create(A);function P(t){["next","throw","return"].forEach((function(e){u(t,e,(function(t){return this._invoke(e,t)}))}))}function R(t,n){var r;i(this,"_invoke",{value:function(o,i){function c(){return new n((function(r,c){!function r(o,i,c,s){var E=p(t[o],t,i);if("throw"!==E.type){var l=E.arg,u=l.value;return u&&"object"==e(u)&&a.call(u,"__await")?n.resolve(u.__await).then((function(t){r("next",t,c,s)}),(function(t){r("throw",t,c,s)})):n.resolve(u).then((function(t){l.value=t,c(l)}),(function(t){return r("throw",t,c,s)}))}s(E.arg)}(o,i,r,c)}))}return r=r?r.then(c,c):c()}})}function C(e,n){var r=n.method,a=e.iterator[r];if(a===t)return n.delegate=null,"throw"===r&&e.iterator.return&&(n.method="return",n.arg=t,C(e,n),"throw"===n.method)||"return"!==r&&(n.method="throw",n.arg=new TypeError("The iterator does not provide a '"+r+"' method")),m;var o=p(a,e.iterator,n.arg);if("throw"===o.type)return n.method="throw",n.arg=o.arg,n.delegate=null,m;var i=o.arg;return i?i.done?(n[e.resultName]=i.value,n.next=e.nextLoc,"return"!==n.method&&(n.method="next",n.arg=t),n.delegate=null,m):i:(n.method="throw",n.arg=new TypeError("iterator result is not an object"),n.delegate=null,m)}function b(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function I(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function V(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(b,this),this.reset(!0)}function w(n){if(n||""===n){var r=n[s];if(r)return r.call(n);if("function"==typeof n.next)return n;if(!isNaN(n.length)){var o=-1,i=function e(){for(;++o<n.length;)if(a.call(n,o))return e.value=n[o],e.done=!1,e;return e.value=t,e.done=!0,e};return i.next=i}}throw new TypeError(e(n)+" is not iterable")}return i(y,"constructor",{value:N.prototype=g,configurable:!0}),i(g,"constructor",{value:N,configurable:!0}),N.displayName=u(g,l,"GeneratorFunction"),n.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===N||"GeneratorFunction"===(e.displayName||e.name))},n.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,g):(t.__proto__=g,u(t,l,"GeneratorFunction")),t.prototype=Object.create(y),t},n.awrap=function(t){return{__await:t}},P(R.prototype),u(R.prototype,E,(function(){return this})),n.AsyncIterator=R,n.async=function(t,e,r,a,o){void 0===o&&(o=Promise);var i=new R(d(t,e,r,a),o);return n.isGeneratorFunction(e)?i:i.next().then((function(t){return t.done?t.value:i.next()}))},P(y),u(y,l,"Generator"),u(y,s,(function(){return this})),u(y,"toString",(function(){return"[object Generator]"})),n.keys=function(t){var e=Object(t),n=[];for(var r in e)n.push(r);return n.reverse(),function t(){for(;n.length;){var r=n.pop();if(r in e)return t.value=r,t.done=!1,t}return t.done=!0,t}},n.values=w,V.prototype={constructor:V,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(I),!e)for(var n in this)"t"===n.charAt(0)&&a.call(this,n)&&!isNaN(+n.slice(1))&&(this[n]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var n=this;function r(r,a){return c.type="throw",c.arg=e,n.next=r,a&&(n.method="next",n.arg=t),!!a}for(var o=this.tryEntries.length-1;0<=o;--o){var i=this.tryEntries[o],c=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var s=a.call(i,"catchLoc"),E=a.call(i,"finallyLoc");if(s&&E){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(s){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!E)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(t,e){for(var n=this.tryEntries.length-1;0<=n;--n){var r=this.tryEntries[n];if(r.tryLoc<=this.prev&&a.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var o=r;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=e&&e<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=e,o?(this.method="next",this.next=o.finallyLoc,m):this.complete(i)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var n=this.tryEntries[e];if(n.finallyLoc===t)return this.complete(n.completion,n.afterLoc),I(n),m}},catch:function(t){for(var e=this.tryEntries.length-1;0<=e;--e){var n=this.tryEntries[e];if(n.tryLoc===t){var r=n.completion;if("throw"===r.type){var a=r.arg;I(n)}return a}}throw new Error("illegal catch attempt")},delegateYield:function(e,n,r){return this.delegate={iterator:w(e),resultName:n,nextLoc:r},"next"===this.method&&(this.arg=t),m}},n}function i(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function c(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?i(Object(n),!0).forEach((function(e){s(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function s(t,e,n){return(e=E(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function E(t){var n=function(t,n){if("object"!=e(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0===r)return("string"===n?String:Number)(t);var a=r.call(t,n||"default");if("object"!=e(a))return a;throw new TypeError("@@toPrimitive must return a primitive value.")}(t,"string");return"symbol"==e(n)?n:String(n)}function l(t,e,n,r,a,o,i){try{var c=t[o](i),s=c.value}catch(t){return void n(t)}c.done?e(s):Promise.resolve(s).then(r,a)}function u(t){return function(){var e=this,n=arguments;return new Promise((function(r,a){var o=t.apply(e,n);function i(t){l(o,r,a,i,c,"next",t)}function c(t){l(o,r,a,i,c,"throw",t)}i(void 0)}))}}Component({properties:{options:Object},data:{theme:"cm",mode:null,invitedRoom:null,currentRoom:null,inviteInfos:null,invitee:null,users:null,peersMap:null,peersArray:null,peersNum:null,partner:null,isPartnerJoined:!1,permissionGranted:!1,navbackCalled:!1},observers:{peersMap:function(t){var e,a=getApp().globalData.callKit,o=a.data.invitedRoom,i=a.data.currentRoom;if("multi"===this.data.mode){var c=(0,r.filterPeersMap)(this.data.peersMap,null==o?void 0:o.id,null==i?void 0:i.id),s=c.length;this.setData({peersArray:c,peersNum:s},(function(){}))}else{var E,l,u=(null===(E=Object.values(this.data.peersMap))||void 0===E?void 0:E.filter((function(t){var e;return"system"!=(null==t||null===(e=t.instance)||void 0===e?void 0:e.pin)})))[0];switch(null==u||null===(l=u.instance)||void 0===l?void 0:l.state){case"joined":this.setData({isPartnerJoined:!0});break;case"reject":wx.showToast({title:"对方拒接",icon:"none"}),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:"对方拒接"}),this.navback(!0),a.resetData();break;case"timeout":wx.showToast({title:"对方超时未接",icon:"none"}),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:"对方超时未接"}),this.navback(!0),a.resetData();break;case"leaved":var d=null===(e=u.externalInfo)||void 0===e?void 0:e.EXCEPTION_LEAVE,p=a.data.exceptLevelToast;!0!==d&&"true"!==d||!p?(wx.showToast({title:"对方挂断",icon:"none"}),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:"对方挂断"}),this.navback(!0)):(wx.showToast({title:p,icon:"none",duration:n.TOAST_SHOW_TIME}),this.navback(!0,n.TOAST_SHOW_TIME)),a.resetData()}this.setData({partner:u},(function(){}))}},peersArray:function(){},navbackCalled:function(){}},lifetimes:{attached:function(){var t,e,r,a,o,i,c,s,E,l=getApp().globalData.callKit;this.setData({mode:null==l||null===(t=l.data)||void 0===t?void 0:t.mode,theme:null==l||null===(e=l.data)||void 0===e?void 0:e.theme,invitedRoom:null==l||null===(r=l.data)||void 0===r?void 0:r.invitedRoom,currentRoom:null==l||null===(a=l.data)||void 0===a?void 0:a.currentRoom,inviteInfos:null==l||null===(o=l.data)||void 0===o?void 0:o.inviteInfos,avatar:null==l||null===(i=l.data)||void 0===i?void 0:i.avatar,invitee:null==l||null===(c=l.data)||void 0===c?void 0:c.invitee,users:null==l||null===(s=l.data)||void 0===s?void 0:s.users,peersMap:null==l||null===(E=l.data)||void 0===E?void 0:E.peersMap},(function(){})),this.handleModeUpdate=this.handleModeUpdate.bind(this),this.handleInvitedRoomUpdate=this.handleInvitedRoomUpdate.bind(this),this.handleCurrentRoomUpdate=this.handleCurrentRoomUpdate.bind(this),this.handleInviteInfosUpdate=this.handleInviteInfosUpdate.bind(this),this.handlePeersMapUpdated=this.handlePeersMapUpdated.bind(this),this.handleNavback=this.handleNavback.bind(this),this.handleCallkitEvent=this.handleCallkitEvent.bind(this),l.on(n.RTCCLIENT_DATA_UPDATED.MODE_UPDATED,this.handleModeUpdate),l.on(n.RTCCLIENT_DATA_UPDATED.INVITEDROOM_UPDATED,this.handleInvitedRoomUpdate),l.on(n.RTCCLIENT_DATA_UPDATED.CURRENTROOM_UPDATED,this.handleCurrentRoomUpdate),l.on(n.RTCCLIENT_DATA_UPDATED.INVITEINFOS_UPDATED,this.handleInviteInfosUpdate),l.on(n.RTCCLIENT_DATA_UPDATED.PEERSMAP_UPDATED,this.handlePeersMapUpdated),l.on(n.RTCVIEW_COMPONENT_EVENT.NAVBACK,this.handleNavback),l.on(n.SEND_MESSAGE_TYPE.EVENT,this.handleCallkitEvent)},detached:function(){var t=getApp().globalData.callKit;t.off(n.RTCCLIENT_DATA_UPDATED.MODE_UPDATED,this.handleModeUpdate),t.off(n.RTCCLIENT_DATA_UPDATED.INVITEDROOM_UPDATED,this.handleInvitedRoomUpdate),t.off(n.RTCCLIENT_DATA_UPDATED.CURRENTROOM_UPDATED,this.handleCurrentRoomUpdate),t.off(n.RTCCLIENT_DATA_UPDATED.INVITEINFOS_UPDATED,this.handleInviteInfosUpdate),t.off(n.RTCCLIENT_DATA_UPDATED.PEERSMAP_UPDATED,this.handlePeersMapUpdated),t.off(n.RTCVIEW_COMPONENT_EVENT.NAVBACK,this.handleNavback),t.off(n.SEND_MESSAGE_TYPE.EVENT,this.handleCallkitEvent),t.resetData()},ready:function(){},error:function(t){}},methods:{handleModeUpdate:function(){var t=getApp().globalData.callKit.data.mode;this.setData({mode:t})},handleInvitedRoomUpdate:function(){var t=getApp().globalData.callKit.data.invitedRoom;this.setData({invitedRoom:t})},handleCurrentRoomUpdate:function(){var t=getApp().globalData.callKit.data.currentRoom;this.setData({currentRoom:t})},handleInviteInfosUpdate:function(){var t=getApp().globalData.callKit,e=t.data.inviteInfos,n=t.data.avatar,r=t.data.invitee,a=t.data.users;this.setData({inviteInfos:e,avatar:n,invitee:r,users:a})},handleInviteeUpdated:function(){var t=getApp().globalData.callKit.data.invitee;this.setData({invitee:t})},handleUsersUpdated:function(){var t=getApp().globalData.callKit.data.users;this.setData({users:t})},handlePeersMapUpdated:function(){var t=getApp().globalData.callKit.data.peersMap;this.setData({peersMap:t})},handleNavback:function(){this.navback()},handleCallkitEvent:function(t){var e=t.type;if(e)switch(e){case n.EVENT_TYPE.LOGIN_KICK:this.handleInterruption();break;case n.EVENT_TYPE.INVITE_TIMEOUT:this.handleInterruption("timeout");break;case n.EVENT_TYPE.URGE_TIMEOUT:this.handleUrgeTimeout()}},handleInterruption:function(){var t=arguments,e=this;return u(o().mark((function r(){var a,i,s,E,l,u;return o().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=0<t.length&&void 0!==t[0]?t[0]:"other",i=getApp().globalData.callKit,s=i.data.invitedRoom,E=i.data.currentRoom,s)return r.prev=6,r.next=9,i.rejectRoom(s,{reason:a});r.next=15;break;case 9:r.next=14;break;case 11:r.prev=11,r.t0=r.catch(6);case 14:i.setInvitedRoom(null);case 15:if(E)return r.prev=16,r.next=19,i.leaveRoom(E,{needRemove:!1,reason:a});r.next=25;break;case 19:r.next=24;break;case 21:r.prev=21,r.t1=r.catch(16);case 24:i.setCurrentRoom(null);case 25:l=!1,(u=i.data.timeoutToast)&&"timeout"==a&&(e.showCustomToast(u),l=!0),i.data=c(c({},i.data),{},{invitedRoom:null,currentRoom:null}),e.setData({invitedRoom:i.data.invitedRoom,currentRoom:i.data.currentRoom}),i.resetData(),e.navback(l,l?n.TOAST_SHOW_TIME:0);case 32:case"end":return r.stop()}}),r,null,[[6,11],[16,21]])})))()},handleUrgeTimeout:function(){var t=getApp().globalData.callKit;try{var e=this.selectComponent("#CallComponent");e&&e.setUrgeBtn&&"function"==typeof e.setUrgeBtn&&(e.setUrgeBtn(),t.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.URGE_PEER_EXPOSURE}))}catch(t){}},onTapInvitePageAccept:function(){var t=this;return u(o().mark((function e(){var r,a,i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.invitePageAcceptClicking)return e.abrupt("return");e.next=2;break;case 2:return t.setData({invitePageAcceptClicking:!0}),r=getApp().globalData.callKit,a=r.data.invitedRoom,e.prev=6,r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_ACCEPT_ENTER}),e.next=10,r.joinRoom(a);case 10:i=e.sent,r.data=c(c({},r.data),{},{pushurl:i,invitedRoom:null,currentRoom:a}),t.setData({invitedRoom:r.data.invitedRoom,currentRoom:r.data.currentRoom}),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_ACCEPT_SUCCESS,msg:"邀请页点击接听成功，拿到拉流地址",pushUrl:i}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(6),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_ACCEPT_FAILED,err:e.t0});case 20:return e.prev=20,t.setData({invitePageAcceptClicking:!1}),e.finish(20);case 23:case"end":return e.stop()}}),e,null,[[6,16,20,23]])})))()},onTapInvitePageReject:function(){var t=this;return u(o().mark((function e(){var r,a;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp().globalData.callKit,a=r.data.invitedRoom,e.prev=3,r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_REJECT_ENTER}),e.next=7,r.rejectRoom(a);case 7:r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_REJECT_SUCCESS,msg:"邀请页点击拒接成功"}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(3),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_SELF_REJECT_FAILED,err:e.t0});case 14:r.data=c(c({},r.data),{},{invitedRoom:null}),t.setData({invitedRoom:r.data.invitedRoom}),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.SELF_REJECT}),r.resetData(),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:"自己在邀请页面点击拒接"}),t.navback();case 20:case"end":return e.stop()}}),e,null,[[3,10]])})))()},onInvitePageTimeout:function(){var t=this;return u(o().mark((function e(){var r,a,i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp().globalData.callKit,a=r.data.invitedRoom,i=r.data.timeoutToast,e.prev=3,r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_TIMEOUT_ENTER}),e.next=7,r.rejectRoom(a,{reason:"timeout"});case 7:r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_TIMEOUT_SUCCESS,msg:"邀请页超时未接听"}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(3),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_TIMEOUT_FAILED,err:e.t0});case 14:return e.prev=14,timeoutToast&&wx.showToast({title:i}),e.finish(14);case 17:r.data=c(c({},r.data),{},{invitedRoom:null}),t.setData({invitedRoom:r.data.invitedRoom}),r.resetData(),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:"邀请页超时未接起"}),t.navback();case 22:case"end":return e.stop()}}),e,null,[[3,10,14,17]])})))()},onInvitePageDetached:function(){var t=this;return u(o().mark((function e(){var r,a;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp().globalData.callKit,a=r.data.invitedRoom,e.prev=3,r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_DETACH_ENTER}),e.next=7,r.rejectRoom(a);case 7:r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_DETACH_SUCCESS,msg:"邀请页点击返回，拒接当前通话"}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(3),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_INVITING_DETACH_FAILED,err:e.t0});case 14:return e.prev=14,r.data=c(c({},r.data),{},{invitedRoom:null}),t.setData({invitedRoom:r.data.invitedRoom}),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.INVITING_PAGE_DETACHED,msg:"邀请页返回上一页拒接"}),r.resetData(),e.finish(14);case 20:case"end":return e.stop()}}),e,null,[[3,10,14,20]])})))()},onTapCallPageHungup:function(t){var e=this;return u(o().mark((function r(){var a,i,s,E,l,u,d,p,h,v,T;return o().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=getApp().globalData.callKit,i=a.data.currentRoom,s=a.data.mode,E="multi"!==s,a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_HUNGUP_ENTER}),r.prev=6,"no_mic"==(null===(p=t.detail)||void 0===p?void 0:p.reason)?(l="通话页点击挂断成功，麦克风无权限，具体原因为 ".concat(null===(v=t.detail)||void 0===v?void 0:v.reason),u="自己在通话页点击挂断，麦克风无权限",d="other"):"no_camera"==(null===(h=t.detail)||void 0===h?void 0:h.reason)?(l="通话页点击挂断成功，摄像头无权限，具体原因为 ".concat(null===(T=t.detail)||void 0===T?void 0:T.reason),u="自己在通话页点击挂断，摄像头无权限",d="other"):(l="通话页点击挂断成功",u="自己在通话页点击挂断"),r.next=10,a.leaveRoom(i,c({needRemove:E},d&&{reason:d}));case 10:a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_HUNGUP_SUCCESS,msg:l}),r.next=17;break;case 13:r.prev=13,r.t0=r.catch(6),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_HUNGUP_FAILED,err:r.t0});case 17:return r.prev=17,a.data=c(c({},a.data),{},{currentRoom:null}),e.setData({currentRoom:a.data.currentRoom}),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.MEETING_PAGE_REJECT}),a.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.NAVBACK_FROM_CALL_PAGE,msg:u}),e.navback(),r.finish(17);case 24:case"end":return r.stop()}}),r,null,[[6,13,17,24]])})))()},onCallingPageDetached:function(){var t=this;return u(o().mark((function e(){var r,a,i,s;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp().globalData.callKit,a=r.data.currentRoom,i=r.data.mode,s="multi"!==i,e.prev=5,r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_DETACH_ENTER}),e.next=9,r.leaveRoom(a,{needRemove:s});case 9:r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_DETACH_SUCCESS,msg:"通话页点击返回，挂断当前通话"}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(5),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.RTCVIEW_CALLING_DETACH_FAILED,err:e.t0});case 16:return e.prev=16,r.data=c(c({},r.data),{},{currentRoom:null}),t.setData({currentRoom:r.data.currentRoom}),r.emit(n.SEND_MESSAGE_TYPE.EVENT,{type:n.EVENT_TYPE.MEETING_EXITED,msg:"通话页返回上一页挂断"}),r.resetData(),e.finish(16);case 22:case"end":return e.stop()}}),e,null,[[5,12,16,22]])})))()},navback:function(){var t=0<arguments.length&&void 0!==arguments[0]&&arguments[0],e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:1500;if(!0!==this.data.navbackCalled){var n=this;setTimeout((function(){n.setData({navbackCalled:!0}),(0,a.navigateBackFromCurrentPage)()}),t?e:0)}},onSwitchToAudio:function(){return u(o().mark((function t(){var e,n;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e=getApp().globalData.callKit,n=e.data.invitedRoom||e.data.currentRoom,(0,a.sendNotify)(n,{type:"5"}),e.setMode("singleAudio");case 4:case"end":return t.stop()}}),t)})))()},getSettingRecord:function(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{scope:"scope.record",content:"请前往设置页打开麦克风"};return new Promise((function(e,n){wx.getSetting({success:function(n){var r=n.authSetting[t.scope];!0===r?e(!0):void 0===r?wx.authorize({scope:t.scope,success:function(){e(!0)}}):!1===r&&wx.showModal({title:"授权提示",content:t.content,confirmText:"去授权",showCancel:!1,success:function(n){n.confirm&&wx.openSetting({success:function(n){n.authSetting[t.scope]&&e(!0)}})}})}})}))},getScope:function(){var t=this;return new Promise((function(e,n){var r=t.getSettingRecord(),a=t.getSettingRecord({scope:"scope.camera",content:"请前往设置页打开摄像头"});Promise.all([r,a]).then((function(n){n[0]&&n[1]&&(wx.showToast({icon:"none",title:"获取麦克风/摄像头权限成功"}),t.setData({permissionGranted:!0}),e(!0))}))}))},showCustomToast:function(t){var e=1<arguments.length&&void 0!==arguments[1]?arguments[1]:n.TOAST_SHOW_TIME;try{var r=this.selectComponent("#ToastComponent");r&&r.show&&"function"==typeof r.show&&r.show(t,e)}catch(t){}}}});
},{isPage:false,isComponent:true,currentFile:'jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.js'});require("jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.js");