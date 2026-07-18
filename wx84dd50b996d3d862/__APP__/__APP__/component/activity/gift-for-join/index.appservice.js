$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'signList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'__showScore']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./component/activity/gift-for-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var eN=_v()
_(r,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,2,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,0,bO,e,s,gg,eN,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/activity/gift-for-join/index.wxml'] = [$gwx_XC_1, './component/activity/gift-for-join/index.wxml'];else __wxAppCode__['component/activity/gift-for-join/index.wxml'] = $gwx_XC_1( './component/activity/gift-for-join/index.wxml' );
	;__wxRoute = "component/activity/gift-for-join/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/activity/gift-for-join/index.js";define("component/activity/gift-for-join/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var n=u(t);if(n&&n.has(e))return n.get(e);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var o=i?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(r,a,o):r[a]=e[a]}r.default=e,n&&n.set(e,r);return r}(require("../../../service/complex/api.js")),i=c(require("../../../utils/cache/cacheutil.js")),a=c(require("../../../utils/debounce.js")),o=c(require("../../../utils/dayjs.js")),s=require("../../../service/complex/activity-helper.js");function c(e){return e&&e.__esModule?e:{default:e}}function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(u=function(e){return e?n:t})(e)}var p,l=getApp().globalData.navigationBarHeight,f=!1;function g(){return new Promise((function(e){var t=wx.getStorageSync("cachekey.userinfo");t&&t.data?e({userid:t.data.userid,session:t.data.session,nickname:t.data.nickname,headimage:t.data.headimage}):e({userid:0,session:""})}))}function d(e){var t=e.giftConfigList.filter((function(e){return e.integral>0}));if(0===t.length)return console.error("签到没有配置积分奖励：",e),0;var n=0;return t.filter((function(e){return 0===e.addedGoods})).map((function(e){n+=e.integral})),n}function w(e){var t=!0,n="https://z.autoimg.cn/miniprogram_service/wxapp/welfare/base/sign-coin.png",r=e.giftConfigList.filter((function(e){return e.giftUrl||e.activityImg}));return 7===e.whichDay&&(t=!1,n="https://z.autoimg.cn/miniprogram_service/wxapp/welfare/base/sign-gift.png"),e.added&&r.length&&r[0].giftUrl&&(t=!1,n="https://s.autoimg.cn/quickapp/wx-pro/welfare2/sign-gift.png"),e.added&&r.length&&r[0].activityImg&&(t=!1,n="https://s.autoimg.cn/quickapp/wx-pro/welfare2/sign-gift.png"),{showScore:t,back:"url('".concat(n,"') no-repeat")}}function h(e){return e.status?"已签到":e.today?"签到领取":"".concat(e.whichDay,"天")}function m(e){return e.status?"#FAC8C8":e.today?"#F6F2C8":"#FFEFEE"}Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,pageName:{type:String,value:""}},data:{popStyle:"top: ".concat(l+40,"px;"),popShow:!1,scorePackNumber:0,signList:[],products:[],animationData1:null,animationData2:null,animationData3:null},pageLifetimes:{show:function(){this.__waitFunctionName&&(this[this.__waitFunctionName](),this.__waitFunctionName="")}},methods:{show:function(){var e=this;return n(t().mark((function n(){var r,a,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!f){t.next=3;break}return console.log("展示过了"),t.abrupt("return");case 3:return f=!0,i.default.put(i.default.NoviceGiftPack,(0,o.default)().format("YYYYMMDD"),-1),t.next=7,g();case 7:if(t.sent.userid){t.next=14;break}return t.next=11,(0,s.getActivityIsClose)();case 11:if(!t.sent){t.next=14;break}return t.abrupt("return");case 14:return t.next=16,(0,s.getNewUserGiftFunc)();case 16:if(!(r=t.sent)){t.next=24;break}if(a=r.hasReceived,c=r.products,a){t.next=22;break}return e.getGoodsListFun(c),t.abrupt("return");case 22:return e.showScorePack(),t.abrupt("return");case 24:case"end":return t.stop()}}),n)})))()},getGoodsListFun:function(e){var i=this;return n(t().mark((function n(){var a,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.getGoodsList({product_type:1});case 3:if((a=t.sent).result){t.next=6;break}throw a;case 6:(o=a.result.list).length=2,o.map((function(t){e.push({img:t.product.img,typeName:"积分可兑"})})),i.setData({products:e},(function(){i.showNewUserGuide()})),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(0),console.log(t.t0);case 15:case"end":return t.stop()}}),n,null,[[0,12]])})))()},showNewUserGuide:(p=n(t().mark((function e(){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.setData({popShow:!0}),e.next=3,g();case 3:n=e.sent,getApp().AH_STAT.Event.stat("evt","show","auto_reg_new_gift_window_show",{userid:n.userid});case 5:case"end":return e.stop()}}),e,this)}))),function(){return p.apply(this,arguments)}),showScorePack:function(){var i=this;return n(t().mark((function n(){var a,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,g();case 2:if(0!==(a=t.sent).userid){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,t.next=8,r.getSignList();case 8:o=t.sent,s=o.result.map((function(t){var n=w(t);return e(e({},t),{},{__showScore:n.showScore,__backStyle:n.back,__integral:d(t),__current:h(t),__color:m(t)})})),i.setData({scorePackNumber:1,signList:s}),getApp().AH_STAT.Event.stat("evt","show","auto_reg_old_gif_window_show",{userid:a.userid}),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(5),console.error(t.t0);case 17:case"end":return t.stop()}}),n,null,[[5,14]])})))()},optionClick:(0,a.default)((function(){var e=this.data.pageName;if(e&&"home"===e)return getApp().AH_STAT.Event.stat("evt","click","auto_reg_new_gift_window_click"),wx.navigateTo({url:"/activity-package/welfare/index/index?openFrom=newpop"}),void this.popHideFunction();this.getNewGiftPack()}),300),getNewGiftPack:function(){var e=this;return n(t().mark((function n(){var a,o,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,g();case 2:if(0!==t.sent.userid){t.next=7;break}return e.__waitFunctionName="getNewGiftPack",wx.navigateTo({url:"/view/login/authorize/index"}),t.abrupt("return");case 7:return t.prev=7,t.next=10,r.receiveNewGift();case 10:a=t.sent,o=a.result,s=o.hasReceived,c=o.products,s&&(e.triggerEvent("refresh"),c&&c.length>0&&i.default.put(i.default.ActivityNewUserPacket,c.map((function(e){return{numberStr:e.ext1,rewards:e.ext2,type:"new"}})),-1),e.toActivityPage()),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(7),console.error(t.t0),-2===t.t0.returncode&&wx.showToast({icon:"none",title:"您已领取过新手礼包，不可重复领取哦",duration:1e3});case 19:case"end":return t.stop()}}),n,null,[[7,15]])})))()},popHideFunction:function(e){if(this.__animationTimer&&clearTimeout(this.__animationTimer),(0,s.renderScoreNotReceived)(),this.setData({popShow:!1,scorePackNumber:0}),e&&"tap"===e.type){var t=e.currentTarget.dataset.type;if("new"===t){var n=this.data.pageName;n&&"home"===n&&getApp().AH_STAT.Event.stat("evt","click","auto_reg_new_gift_window_close_click")}"old"===t&&getApp().AH_STAT.Event.stat("evt","click","auto_reg_old_gif_window_close_click")}},toActivityPage:function(){this.popHideFunction(),wx.navigateTo({url:"/activity-package/welfare/index/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_reg_old_gif_window_click")},layerFunctionContinue:function(){this.triggerEvent("continue")},newUserGuideAnimation:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.__animationTimer&&clearTimeout(this.__animationTimer),this.__animationTimer=setTimeout((function(){e.setData({animationData1:e.createAnimation(),animationData2:e.createAnimation(500),animationData3:e.createAnimation(1e3)},(function(){e.newUserGuideAnimation(1500)}))}),t)},createAnimation:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=wx.createAnimation();return t.scale(1.1).step({duration:250,timingFunction:"linear",delay:e}),t.scale(1).step({duration:250,timingFunction:"linear"}),t}}});
},{isPage:false,isComponent:true,currentFile:'component/activity/gift-for-join/index.js'});require("component/activity/gift-for-join/index.js");