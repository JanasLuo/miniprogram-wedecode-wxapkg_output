$gwx_XC_132=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_132 || [];
function gz$gwx_XC_132_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_132_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_132_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_132_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stepShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_132_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_132_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_132=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_132=true;
var x=['./pages/mine/components/activity-sign-steps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_132_1()
var oBFB=_v()
_(r,oBFB)
if(_oz(z,0,e,s,gg)){oBFB.wxVkey=1
}
oBFB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_132";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_132();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mine/components/activity-sign-steps/index.wxml'] = [$gwx_XC_132, './pages/mine/components/activity-sign-steps/index.wxml'];else __wxAppCode__['pages/mine/components/activity-sign-steps/index.wxml'] = $gwx_XC_132( './pages/mine/components/activity-sign-steps/index.wxml' );
	;__wxRoute = "pages/mine/components/activity-sign-steps/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mine/components/activity-sign-steps/index.js";define("pages/mine/components/activity-sign-steps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=a?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(n,i,o):n[i]=e[i]}n.default=e,r&&r.set(e,n);return n}(require("../../../../service/complex/api.js")),i=u(require("../../../../utils/debounce.js")),o=u(require("../../../../service/user.js")),c=require("../../../../service/complex/activity-helper.js");function u(e){return e&&e.__esModule?e:{default:e}}function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}Component({properties:{red:{type:Boolean,value:!1},day:{type:Number,value:0},userScoreTotal:{type:Number,value:0,observer:"updateStepClick"},userScoreTotalFormat:{type:String,value:0}},data:{stepShow:!1,stepIntegrals:[],animationData:null},lifetimes:{created:function(){this.updateStepClick()}},pageLifetimes:{show:function(){this.__backReload&&((0,c.getUserInfo)(),this.__backReload=!1)}},methods:{exchangeClick:(0,i.default)(function(){var e=n(r().mark((function e(t){var n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,c.getUserInfo)();case 2:if(e.sent.userid){e.next=7;break}return this.__backReload=!0,o.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 7:n=t.currentTarget.dataset.item,wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(n.exchangeId,"&productId=").concat(n.productId)});case 9:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),toActivity:(0,i.default)((function(){this.triggerEvent("click")}),300),toSginTask:(0,i.default)((function(){wx.navigateTo({url:"/activity-package/welfare/index/index?openFrom=mine&anchor=dayTask"}),getApp().ah_stat().Event.stat("evt","click","owner_page_module_click",{module:31})}),300),updateStepClick:function(){var e=this;this.stepTimer&&clearTimeout(this.stepTimer),this.stepTimer=setTimeout((function(){e.initStep(),clearTimeout(e.stepTimer)}),1e3)},initStep:function(){var e=this;return n(r().mark((function n(){var i,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=[],r.prev=1,r.next=4,a.getIntegralExchangeNode();case 4:if((o=r.sent).result&&o.result.list&&!(o.result.list.length<=0)){r.next=7;break}throw o;case 7:i=o.result.list.map((function(e){return t(t({},e),{},{integralCountFormat:(0,c.handleExchangeScoreFormat)(e.integralCount)})})),e.setData({stepIntegrals:i,stepShow:!0},(function(){i.length&&e.createAnimation()})),r.next=13;break;case 11:r.prev=11,r.t0=r.catch(1);case 13:case"end":return r.stop()}}),n,null,[[1,11]])})))()},createAnimation:function(){var t=this,r=this.data,n=r.userScoreTotal,a=r.stepIntegrals;try{if(!a.length)throw!1;var i=a.map((function(e){return e.integralCount})),o=[0].concat(e(i),[5e6]),c=this.createSelectorQuery();c.selectAll(".step__section").boundingClientRect(),c.select(".step__item_0").boundingClientRect(),c.exec((function(e){var r=e[0],a=e[1],i=0,c=0;r.map((function(e,t,r){var u=t+1,s=o[t+1],l=o[u]-o[u-1],p=e.width;if(n>=s)i+=p,c+=1;else if(t===c){var d=p-a.width;0!==t&&r.length-1!==t||(d+=a.width/2);var f=o[t],h=n-f;if(!h)return;i+=d*(h/l)+a.width/2}})),i=i>=r.width?r.width:parseInt(i);var u=wx.createAnimation();u.width(i).step({duration:10*i,timingFunction:"linear"}),t.setData({animationData:u})}))}catch(e){console.error(e);var u=this.createSelectorQuery();u.select(".step__group").boundingClientRect(),u.exec((function(e){var r=e[0],a=r.width*(n/5e6);a=a>=r.width?r.width:parseInt(a);var i=wx.createAnimation();i.width(a).step({duration:15*a,timingFunction:"linear"}),t.setData({animationData:i})}))}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mine/components/activity-sign-steps/index.js'});require("pages/mine/components/activity-sign-steps/index.js");