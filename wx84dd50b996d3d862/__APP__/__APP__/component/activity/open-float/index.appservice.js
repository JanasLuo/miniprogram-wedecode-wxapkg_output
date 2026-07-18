$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./component/activity/open-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/activity/open-float/index.wxml'] = [$gwx_XC_4, './component/activity/open-float/index.wxml'];else __wxAppCode__['component/activity/open-float/index.wxml'] = $gwx_XC_4( './component/activity/open-float/index.wxml' );
	;__wxRoute = "component/activity/open-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/activity/open-float/index.js";define("component/activity/open-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=s(t);if(n&&n.has(e))return n.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var c=r?Object.getOwnPropertyDescriptor(e,i):null;c&&(c.get||c.set)?Object.defineProperty(a,i,c):a[i]=e[i]}a.default=e,n&&n.set(e,a);return a}(require("../../../service/complex/api.js")),a=u(require("../../../utils/cache/cacheutil.js")),r=u(require("../../../utils/debounce.js")),i=u(require("../../../utils/dayjs.js")),c=require("../../../service/complex/activity-helper.js");function u(e){return e&&e.__esModule?e:{default:e}}function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(s=function(e){return e?n:t})(e)}function o(){return new Promise((function(e){var t=wx.getStorageSync("cachekey.userinfo");t&&t.data?e({userid:t.data.userid,session:t.data.session,nickname:t.data.nickname,headimage:t.data.headimage}):e({userid:0,session:""})}))}function l(e){var t=e.giftConfigList.filter((function(e){return e.integral>0}));if(0===t.length)return console.error("签到没有积分奖励？？？",e),0;if(t.length>1){var n=0;return t.map((function(e){return n=parseInt(n+e.integral)})),n}return t[0].integral}Component({properties:{isFixed:{type:Boolean,value:!0},zIndex:{type:Number,value:0},pageName:{type:String,value:""},taskType:{type:Number,value:-1}},data:{hasReceived:!1,isShow:!1,isOpen:!1,scorePackNumber:0,successInfo:"",floatShow:!1,countDownNumber:15,countDownStep:"0%"},lifetimes:{attached:function(){this.initFunc()},detached:function(){this.__countTimer&&clearTimeout(this.__countTimer)}},methods:{initFunc:function(){var n=this;return t(e().mark((function t(){var r,u,s,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(-1!==n.data.taskType){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,(0,c.getActivityIsClose)();case 4:if(!e.sent){e.next=7;break}return e.abrupt("return");case 7:return n.triggerEvent("show"),e.next=10,o();case 10:if(!(r=e.sent)||!r.userid){e.next=16;break}return e.next=14,(0,c.asyncTaskList)();case 14:return n.completeTaskFunc(),e.abrupt("return");case 16:if(u=wx.getStorageSync(a.default.YinDaoSign),s=(0,i.default)().format("YYYY-MM-DD"),u&&u.time!==s&&(a.default.put(a.default.YinDaoSign,1),u=null),u&&!(u.data<3)){e.next=25;break}return l=1,u&&u.data&&(l=u.data+1),a.default.put(a.default.YinDaoSign,l),n.popShowFunction("init"),e.abrupt("return");case 25:case"end":return e.stop()}}),t)})))()},completeTaskFunc:function(){var n=this;return t(e().mark((function t(){var a,r,i,u,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.data,r=a.taskType,i=a.floatShow,u=a.countDownNumber,0!==r&&9!==r&&22!==r){e.next=14;break}if(s=(0,c.checkReadTaskStatus)(r),r||(s=[9,22].every((function(e){return(0,c.checkReadTaskStatus)(e)}))),!s){e.next=7;break}return console.log("已完成，不展示"),e.abrupt("return");case 7:if(i||15!==u||n.setData({floatShow:!0}),n.__countTimer&&clearTimeout(n.__countTimer),u){e.next=12;break}return r?(0,c.completeTaskClick)(n,r):((0,c.completeTaskClick)(n,9),(0,c.completeTaskClick)(n,22)),e.abrupt("return");case 12:return n.__countTimer=setTimeout((function(){var e=u-1;n.setData({countDownNumber:e,countDownStep:"".concat(100-e/15*100,"%")},(function(){n.completeTaskFunc()}))}),1e3),e.abrupt("return");case 14:setTimeout((function(){(0,c.completeTaskClick)(n,r)}),1e3);case 15:case"end":return e.stop()}}),t)})))()},closeFloatCLick:(0,r.default)((function(){this.setData({floatShow:!1})}),300),popShowFunction:function(a){var r=this;return t(e().mark((function t(){var a,i,u,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=!1,i=0,e.next=3,o();case 3:if(0!==e.sent.userid){e.next=8;break}a=!1,e.next=11;break;case 8:return e.next=10,(0,c.getNewUserGiftFunc)();case 10:a=(0,c.hasReceivedFunc)();case 11:if(!a){e.next=19;break}return e.next=14,n.getSignList();case 14:if(u=e.sent,(s=u.result.filter((function(e){return e.today&&0===e.status}))).length&&(i=l(s[0])),i){e.next=19;break}return e.abrupt("return");case 19:if(r.data.successInfo)try{getApp().AH_STAT.Event.stat("evt","show","auto_reg_final_sign_window_show",{taskType:r.data.taskType})}catch(e){}r.setData({hasReceived:a,scorePackNumber:i,isShow:!0});case 21:case"end":return e.stop()}}),t)})))()},popCloseClick:(0,r.default)((function(e){e&&(console.log("点击关闭",e),getApp().AH_STAT.Event.stat("evt","click","auto_reg_final_sign_close_click",{taskType:this.data.taskType})),this.setData({isShow:!1})}),300),toActivityHome:(0,r.default)((function(){if(this.data.pageName&&"store"===this.data.pageName)this.triggerEvent("packet");else{var e=this.data,t=e.taskType,n=e.successInfo?"":"openFrom=newpop";try{"openFrom=newpop"===n?getApp().AH_STAT.Event.stat("evt","click","auto_reg_final_sign_window_click",{taskType:t}):getApp().AH_STAT.Event.stat("evt","click","auto_reg_final_task_window_click",{taskType:t})}catch(e){}this.popCloseClick();var a=getCurrentPages(),r=a.map((function(e){return e.route})).indexOf("activity-package/welfare/index/index");if(r>=0)return a[r].setData({selectedAnchor:"newTask"}),void wx.navigateBack({delta:a.length-r-1});t?wx.navigateTo({url:"/activity-package/welfare/index/index?anchor=newTask&".concat(n)}):wx.navigateTo({url:"/activity-package/welfare/index/index?".concat(n)})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'component/activity/open-float/index.js'});require("component/activity/open-float/index.js");