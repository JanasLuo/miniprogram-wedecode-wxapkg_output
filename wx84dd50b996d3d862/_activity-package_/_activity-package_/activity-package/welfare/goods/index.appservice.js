$gwx2_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_69 || [];
function gz$gwx2_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([[7],[3,'nacTitleColor']])
Z(z[0])
Z([[7],[3,'iconTheme']])
Z([3,'兑换详情'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([3,'商品已兑完'])
Z([3,'page-main'])
Z([[2,'=='],[[6],[[7],[3,'productInfo']],[3,'productType']],[1,1]])
Z([3,'exchangeClick'])
Z([[7],[3,'pageStyle']])
Z([[7],[3,'productInfo']])
Z(z[14])
Z([3,'toMyExchange'])
Z(z[15])
Z(z[16])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([[2,'&&'],[[7],[3,'exchangeShow']],[[7],[3,'productInfo']]])
Z([3,'closeExchange'])
Z(z[16])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_69=true;
var x=['./activity-package/welfare/goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_69_1()
var cKM=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,cKM)
var oLM=_mz(z,'page-loading',['bind:reload',6,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLM)
var lMM=_n('view')
_rz(z,lMM,'hidden',9,e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,10,e,s,gg)){aNM.wxVkey=1
var tOM=_n('list-nodata')
_rz(z,tOM,'text',11,e,s,gg)
_(aNM,tOM)
}
else{aNM.wxVkey=2
var ePM=_n('view')
_rz(z,ePM,'class',12,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,13,e,s,gg)){bQM.wxVkey=1
var oRM=_mz(z,'goods-real',['bind:exchange',14,'pageStyle',1,'productInfo',2],[],e,s,gg)
_(bQM,oRM)
}
else{bQM.wxVkey=2
var xSM=_mz(z,'goods-virtual',['bind:exchange',17,'bind:myExchange',1,'pageStyle',2,'productInfo',3],[],e,s,gg)
_(bQM,xSM)
}
bQM.wxXCkey=1
bQM.wxXCkey=3
bQM.wxXCkey=3
_(aNM,ePM)
}
aNM.wxXCkey=1
aNM.wxXCkey=3
aNM.wxXCkey=3
_(r,lMM)
var oTM=_mz(z,'app-user-login',['bind:userinfo',21,'id',1],[],e,s,gg)
_(r,oTM)
var oJM=_v()
_(r,oJM)
if(_oz(z,23,e,s,gg)){oJM.wxVkey=1
var fUM=_mz(z,'exchange-box',['bind:close',24,'productInfo',1],[],e,s,gg)
_(oJM,fUM)
}
var cVM=_n('app-privacy-setting')
_rz(z,cVM,'id',26,e,s,gg)
_(r,cVM)
oJM.wxXCkey=1
oJM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/goods/index.wxml'] = [$gwx2_XC_69, './activity-package/welfare/goods/index.wxml'];else __wxAppCode__['activity-package/welfare/goods/index.wxml'] = $gwx2_XC_69( './activity-package/welfare/goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/goods/index.js";define("activity-package/welfare/goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var n={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in e)if("default"!==r&&Object.prototype.hasOwnProperty.call(e,r)){var c=o?Object.getOwnPropertyDescriptor(e,r):null;c&&(c.get||c.set)?Object.defineProperty(n,r,c):n[r]=e[r]}n.default=e,a&&a.set(e,n);return n}(require("../../../service/complex/api.js")),r=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e},c=require("../../../service/complex/activity-helper.js"),i=require("../../utils/helper.js");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}var u=getApp().globalData.navigationBarHeight;Page({data:{networkAwait:!0,networkFailed:!1,isNoData:!1,navBackgroundChange:"#FF3C3C",navBackgroundChange1:"#FFFFFF",navBackground:"transparent",nacTitleColorChange:"#FFFFFF",nacTitleColor:"#111E36",iconThemeChange:"white",iconThemeChange1:"black",iconTheme:"black",pageStyle:"padding-top: ".concat(u,"px;"),productId:0,productInfo:"",exchangeShow:!1,exchangeSuccessShow:!1,exchangeFailedShow:!1,exchangeGoodsData:{show:!1},exchangeSuccessData:{show:!1},writeAddress:{show:!1},integralNotEnoughShow:!1,pageWaitForLogin:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_inte_mall_cons_card_pv",this.options),this.setData({exchangeId:e.exchangeId,productId:e.productId},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getGoodsData();case 2:return e.next=4,(0,c.asyncUserScoreTotal)();case 4:case"end":return e.stop()}}),e)}))))},onShow:function(){this.data.pageWaitForLogin&&(this.continueFunction(),this.data.pageWaitForLogin=!1)},onShareAppMessage:function(){var e=this.data,t=e.exchangeId,a=e.productId,n=e.productInfo,o=n.productName,r=n.img;return getApp().globalShareAction({title:o,imageUrl:r,path:"/activity-package/welfare/goods/index?productId=".concat(a,"&exchangeId=").concat(t)})},onPageScroll:function(e){var t=this.data.productInfo.productType;if(e.scrollTop>30){if("transparent"===this.data.navBackground){if(1===t)return void this.setData({navBackground:this.data.navBackgroundChange1,iconTheme:this.data.iconThemeChange1});this.setData({navBackground:this.data.navBackgroundChange,nacTitleColor:this.data.nacTitleColorChange,iconTheme:this.data.iconThemeChange})}}else{if(1===t)return void(this.data.navBackground===this.data.navBackgroundChange1&&this.setData({navBackground:"transparent",nacTitleColor:"#111E36",iconTheme:"black"}));this.data.navBackground===this.data.navBackgroundChange&&this.setData({navBackground:"transparent",nacTitleColor:"#111E36",iconTheme:"black"})}},continueFunction:function(){var e=this;return n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getGoodsData();case 2:return t.next=4,(0,c.asyncUserScoreTotal)();case 4:case"end":return t.stop()}}),t)})))()},userInfoClick:function(){console.log("登录成功"),this.continueFunction()},toGoodsDetail:(0,r.default)((function(){if((0,i.isLogin)()){var e="/pages/h5/index?url=".concat(encodeURIComponent(coupon.url.replace("http://","https://"))),t={auto_open_from:"welfare__open",sharepath:encodeURIComponent(e)},a="/pages/home/index".concat(Util.setQueryParam(t));wx.navigateToMiniProgram({appId:"wxb705452296882372",path:a,extraData:{userInfo:userInfo},fail:function(e){console.error(e)}})}else{this.selectComponent("#loginBox").getUserInfo()}}),300),toMoreGoods:(0,r.default)((function(){var e=getCurrentPages(),t=e.map((function(e){return e.route})).indexOf("activity-package/welfare/store/index");t>=0?wx.navigateBack({delta:e.length-t-1}):wx.redirectTo({url:"/activity-package/welfare/store/index"})}),300),exchangeClick:(0,r.default)((function(){(0,i.isLogin)()?(this.setData({exchangeShow:!0}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:1})):this.selectComponent("#loginBox").getUserInfo()}),300),closeExchange:(0,r.default)((function(){this.setData({exchangeShow:!1})}),300),toShareClick:function(){getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:4})},toMyExchange:function(){(0,i.isLogin)()?(wx.navigateTo({url:"/activity-package/welfare/my-order/index"}),getApp().AH_STAT.Event.stat("evt","click","auto_inte_mall_cons_card_click",{typeid:5})):this.selectComponent("#loginBox").getUserInfo()},getGoodsData:function(){var e=this;return n(a().mark((function n(){var r,i;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=e.data.exchangeId,a.prev=1,a.next=4,o.getGoodsDetailByExchangeId({exchange_id:r});case 4:(i=a.sent).result&&i.result.stock?e.setData({productInfo:t(t({},i.result.product),{},{exchangeId:r,integralCount:i.result.integralCount,integralCountFormat:(0,c.handleExchangeScoreFormat)(i.result.integralCount),img:i.result.product.img.replace("autohomecar__","686x686_c4_autohomecar__"),imgList:(i.result.product.imgList||[]).map((function(e){return e.replace("autohomecar__","686x686_c4_autohomecar__")}))}),productId:i.result.product.productId}):e.setData({isNoData:!0}),a.next=11;break;case 8:a.prev=8,a.t0=a.catch(1),console.error("商品详情",a.t0);case 11:return a.prev=11,e.setData({networkAwait:!1}),a.finish(11);case 14:case"end":return a.stop()}}),n,null,[[1,8,11,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/welfare/goods/index.js'});require("activity-package/welfare/goods/index.js");