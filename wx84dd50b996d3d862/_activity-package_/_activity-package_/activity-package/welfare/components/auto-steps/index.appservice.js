$gwx2_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_62 || [];
function gz$gwx2_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'stepShow']])
Z([[7],[3,'stepIntegrals']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_62=true;
var x=['./activity-package/welfare/components/auto-steps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_62_1()
var lGL=_v()
_(r,lGL)
if(_oz(z,0,e,s,gg)){lGL.wxVkey=1
var aHL=_v()
_(lGL,aHL)
var tIL=function(bKL,eJL,oLL,gg){
var oNL=_v()
_(oLL,oNL)
if(_oz(z,3,bKL,eJL,gg)){oNL.wxVkey=1
}
oNL.wxXCkey=1
return oLL
}
aHL.wxXCkey=2
_2z(z,1,tIL,e,s,gg,aHL,'item','index','index')
}
lGL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-steps/index.wxml'] = [$gwx2_XC_62, './activity-package/welfare/components/auto-steps/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-steps/index.wxml'] = $gwx2_XC_62( './activity-package/welfare/components/auto-steps/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-steps/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-steps/index.js";define("activity-package/welfare/components/auto-steps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u(t);if(r&&r.has(e))return r.get(e);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var o=n?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(i,a,o):i[a]=e[a]}i.default=e,r&&r.set(e,i);return i}(require("../../../../service/complex/api.js")),o=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../utils/helper.js"),s=require("../../../../service/complex/activity-helper");function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(u=function(e){return e?r:t})(e)}Component({properties:{userScoreTotal:{type:Number,value:0,observer:function(e){var t=this;e&&this.data.stepShow&&(this.__createTimer&&clearTimeout(this.__createTimer),this.__createTimer=setTimeout((function(){t.createAnimation(),clearTimeout(t.__createTimer)}),300))}},userScoreTotalFormat:{type:String,value:0}},data:{stepShow:!1,stepIntegrals:[],animationData:null,progressAnimationData:null},lifetimes:{created:function(){this.updateStepClick()},detached:function(){this.__renderAniTimer&&clearTimeout(this.__renderAniTimer)}},pageLifetimes:{show:function(){this.__backReload&&(getUserInfo(),this.__backReload=!1)}},methods:{exchangeClick:(0,o.default)((function(e){if((0,c.isLogin)()){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/activity-package/welfare/goods/index?exchangeId=".concat(t.exchangeId,"&productId=").concat(t.productId)})}else{this.__backReload=!0;var r=getCurrentPages();r[r.length-1].callLoginPopupClick()}}),300),moreGiftClick:function(){this.triggerEvent("more")},updateStepClick:function(){var e=this;this.stepTimer&&clearTimeout(this.stepTimer),this.stepTimer=setTimeout((function(){e.initStep(),clearTimeout(e.stepTimer)}),1e3)},initStep:function(){var e=this;return n(r().mark((function t(){var n,o;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=[!1,!1,!1],t.prev=1,t.next=4,a.getIntegralExchangeNode();case 4:if((o=t.sent).result||o.result.list){t.next=7;break}throw o;case 7:n=o.result.list.map((function(e){return i(i({},e),{},{integralCountFormat:(0,s.handleExchangeScoreFormat)(e.integralCount)})})),e.setData({stepIntegrals:n}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(1);case 13:return t.prev=13,e.setData({stepShow:!0},(function(){e.createAnimation()})),t.finish(13);case 16:case"end":return t.stop()}}),t,null,[[1,11,13,16]])})))()},createAnimation:function(){var e=this,r=this.data,i=r.userScoreTotal,n=r.stepIntegrals;try{if(!n.length)throw!1;var a=n.map((function(e){return e.integralCount})),o=[0].concat(t(a),[5e6]),c=this.createSelectorQuery();c.selectAll(".step__section").boundingClientRect(),c.select(".step__item_0").boundingClientRect(),c.exec((function(t){var r=t[0],n=t[1],a=0,c=0;r.map((function(e,t,r){var s=t+1,u=o[t+1],l=o[s]-o[s-1],p=e.width;if(i>=u)a+=p,c+=1;else if(t===c){var h=p-n.width;0!==t&&r.length-1!==t||(h+=n.width/2);var m=o[t],d=i-m;if(!d)return;a+=h*(d/l)+n.width/2}})),a=a>=r.width?r.width:parseInt(a);var s=wx.createAnimation(),u=wx.createAnimation();u.opacity(1).step({duration:500}),s.width(a).step({duration:10*a,timingFunction:"linear"}),e.setData({animationData:s,progressAnimationData:u},(function(){var t=10*a;e.__renderAniTimer=setTimeout((function(){var t=wx.createAnimation();t.opacity(0).step({duration:200}),e.setData({progressAnimationData:t}),clearTimeout(e.__renderAniTimer)}),t>50?t-50:t)}))}))}catch(t){console.error(t);var s=this.createSelectorQuery();s.select(".step__group").boundingClientRect(),s.exec((function(t){var r=t[0],n=r.width*(i/5e6);n=n>=r.width?r.width:parseInt(n);var a=wx.createAnimation();a.width(n).step({duration:15*n,timingFunction:"linear"}),e.setData({animationData:a})}))}}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-steps/index.js'});require("activity-package/welfare/components/auto-steps/index.js");