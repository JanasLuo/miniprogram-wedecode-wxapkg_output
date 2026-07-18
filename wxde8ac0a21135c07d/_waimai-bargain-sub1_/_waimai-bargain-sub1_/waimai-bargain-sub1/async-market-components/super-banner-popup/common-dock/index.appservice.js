$gwx48_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_29 || [];
function gz$gwx48_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'innerShow']])
Z([3,'common-float-container'])
Z([[2,'!'],[[7],[3,'isScrolling']]])
Z([3,'onClickFloat'])
Z([3,'float-img'])
Z([[6],[[7],[3,'dockData']],[3,'pictureUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_29=true;
var x=['./waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_29_1()
var oLK=_v()
_(r,oLK)
if(_oz(z,0,e,s,gg)){oLK.wxVkey=1
var cMK=_mz(z,'dock',['customClassContainer',1,'visible',1],[],e,s,gg)
var oNK=_mz(z,'image',['bind:tap',3,'class',1,'src',2],[],e,s,gg)
_(cMK,oNK)
_(oLK,cMK)
}
oLK.wxXCkey=1
oLK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.wxml'] = [$gwx48_XC_29, './waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.wxml'] = $gwx48_XC_29( './waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.js";define("waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../utils/commonResourceModal.js"),i=require("../../../adapter/base/baseComponent/index.js"),a=(require("../../../utils/bargainNavigate.js"),require("../../../pages/index/utils/navigateToPhfMp.js")),o=e(require("../../../adapter/globalData/getAppPHF.js")),n=require("../../../utils/schema.js");(0,i.baseComponent)({properties:{dockData:{type:Object,value:null},lxData:{type:Object,value:null}},data:{isScrolling:!1,innerShow:!0},lifetimes:{attached:function(){this.setData({innerShow:!0})},ready:function(){this.properties.lxData&&(0,t.commonResourceModalMv)(this.properties.lxData),this.init(),this.triggerEvent("onComponentReady",{})},detached:function(){(0,o.default)().eventBus.off("indexPageScroll",this.onScroll)}},methods:{init:function(){var e=this;this.scrolling=!1,this.timer=null;var t=function(){clearTimeout(e.timer),e.timer=setTimeout((function(){e.scrolling=!1,e.setData({isScrolling:!1})}),800),!1===e.scrolling&&e.setData({isScrolling:!0}),e.scrolling=!0};(0,o.default)().eventBus.off("indexPageScroll",t),(0,o.default)().eventBus.on("indexPageScroll",t)},onClose:function(){(0,o.default)().globalData.indexDockShown=!0,this.setData({innerShow:!1})},onClickFloat:function(){var e;this.triggerEvent("onComponentClick",{}),this.properties.lxData&&(0,t.commonResourceModalMc)(this.properties.lxData);var i=null===(e=this.properties.dockData)||void 0===e?void 0:e.jumpUrl;i?(i=n.isAppPage(i)?n.getAppPageUrl(i):"/pages/web-view/web-view?type=REDIRECT&webviewUrl=".concat(encodeURIComponent(i)),(0,a.navigateToPhfMp)(i,this.$base)):this.$base.error("content: jumpUrl值为空","D","首页浮窗跳转链接数据异常")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.js'});require("waimai-bargain-sub1/async-market-components/super-banner-popup/common-dock/index.js");