$gwx12_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_30 || [];
function gz$gwx12_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_30=true;
var x=['./factory-package/pages/brandspace/components/block-brands/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-brands/index.wxml'] = [$gwx12_XC_30, './factory-package/pages/brandspace/components/block-brands/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-brands/index.wxml'] = $gwx12_XC_30( './factory-package/pages/brandspace/components/block-brands/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-brands/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-brands/index.js";define("factory-package/pages/brandspace/components/block-brands/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../../../utils/debounce")),n=u(require("../../../../../service/user")),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if("default"!==o&&Object.prototype.hasOwnProperty.call(e,o)){var u=n?Object.getOwnPropertyDescriptor(e,o):null;u&&(u.get||u.set)?Object.defineProperty(a,o,u):a[o]=e[o]}a.default=e,r&&r.set(e,a);return a}(require("../../../../utils/api"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{brandPromotionConfig:{type:Array,value:[]},basicConfig:{type:Object,value:null}},data:{},methods:{brandUserClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,r=t.item,a=t.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_click",{brandUserId:r.factoryUserId,factoryID:r.factoryId,siteID:a+1}),r.live?wx.navigateTo({url:r.jumpUrl}):wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(r.factoryUserId)})}),300),followClick:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_follow_click",{brandUserId:t.factoryUserId,factoryID:t.factoryId}),this.setFollow(e)}),300),upFollowClick:(0,a.default)((function(e){this.cancelFollow(e)}),300),setFollow:function(a){var c=this;return r(e().mark((function r(){var u,s,i,l,f,d,p,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.currentTarget.dataset,s=u.item,i=u.index,l=c.data.brandPromotionConfig,f=l[i].factoryUserId,d="brandPromotionConfig[".concat(i,"].follow"),p=n.default.getUser()){e.next=8;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return",!1);case 8:return e.prev=8,e.next=11,o.setUserAttentionAdd({userId:f,authorization:p.session,autohomeua:getApp().globalData.autohomeua});case 11:(b=e.sent).result&&getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_brand_follow_success_click",{brandUserId:s.factoryUserId,factoryID:s.factoryId}),b.result&&c.setData(t({},d,!0)),b.result&&wx.showToast({title:"关注成功",success:function(){var e=setTimeout((function(){clearTimeout(e),wx.navigateTo({url:"/factory-package/pages/brandhome/index?brandUserId=".concat(f)})}),1500)}}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(8),console.error(e.t0);case 20:case"end":return e.stop()}}),r,null,[[8,17]])})))()},cancelFollow:function(a){var c=this;return r(e().mark((function r(){var u,s,i,l,f,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.currentTarget.dataset.index,s=c.data.brandPromotionConfig,i=s[u].factoryUserId,l="brandPromotionConfig[".concat(u,"].follow"),f=n.default.getUser()){e.next=7;break}return e.abrupt("return",!1);case 7:return e.prev=7,e.next=10,o.setUserAttentionCancel({userId:i,authorization:f.session,autohomeua:getApp().globalData.autohomeua});case 10:(d=e.sent).result&&c.setData(t({},l,!1)),d.result&&wx.showToast({title:"取关成功"}),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(7),console.error(e.t0);case 18:case"end":return e.stop()}}),r,null,[[7,15]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-brands/index.js'});require("factory-package/pages/brandspace/components/block-brands/index.js");