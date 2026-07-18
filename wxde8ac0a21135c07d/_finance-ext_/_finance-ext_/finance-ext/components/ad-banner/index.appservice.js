$gwx9_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_0 || [];
function gz$gwx9_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'adBannerList']],[3,'length']],[1,0]])
Z([3,'banner-container'])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'rpx;']])
Z([1,true])
Z([3,'onImgClick'])
Z([3,'onChange'])
Z([3,'onSwiperCreated'])
Z([1,500])
Z([[7],[3,'currentIndex']])
Z([1,2500])
Z([[7],[3,'adBannerList']])
Z(z[3])
Z([1,false])
Z([[2,'>'],[[6],[[7],[3,'adBannerList']],[3,'length']],[1,1]])
Z(z[3])
Z([[7],[3,'thirdpartyReportUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_0=true;
var x=['./finance-ext/components/ad-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_0_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJ=_mz(z,'banner-swiper',['auto',3,'bind:clickImg',1,'bind:indexChange',2,'bind:swiperCreated',3,'duration',4,'index',5,'interval',6,'list',7,'loop',8,'showDots',9],[],e,s,gg)
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,13,e,s,gg)){cI.wxVkey=1
}
var lK=_mz(z,'image',['hidden',14,'src',1],[],e,s,gg)
_(oH,lK)
cI.wxXCkey=1
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/ad-banner/index.wxml'] = [$gwx9_XC_0, './finance-ext/components/ad-banner/index.wxml'];else __wxAppCode__['finance-ext/components/ad-banner/index.wxml'] = $gwx9_XC_0( './finance-ext/components/ad-banner/index.wxml' );
	;__wxRoute = "finance-ext/components/ad-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/ad-banner/index.js";define("finance-ext/components/ad-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../utils/report.js"),e=require("../utils/mixin.js"),a=require("../utils/utils.js");Component({behaviors:[e.reportBizParamMixins,e.commonMixins],properties:{config:{type:Object,value:{value:[],extraInfo:{},uploadInfo:{}},observer:function(t){this.initConfig(t)}},reportConfig:{type:Object,value:{},observer:function(t){this.initReportConfig(t)}},commonReportData:{type:Object,value:{}},extraParams:{type:Object,value:{openId:"",appId:""}},height:{type:Number,value:380}},data:{currentIndex:0,adBannerList:[],thirdpartyReportUrl:""},attached:function(){this.exposedBannerAd=[]},methods:{initConfig:function(r){var e=r||{},a=e.value,i=void 0===a?[]:a,n=(e.extraInfo,[]);i&&i.length&&i.forEach((function(r){var e=r.turnUrl,a=r.imageUrl;n.push(t(t({},r),{imgUrl:e,img:a}))})),this.setData({adBannerList:n})},initReportConfig:function(t){var r={};if(t&&"{}"!==JSON.stringify(t))r=t;else if(this.data.config&&this.data.config.uploadInfo){var e=this.data.config.uploadInfo.cat||[];r={viewKey:e[0]&&e[0].key,clickKey:e[1]&&e[1].key}}this.reportKeys=r},onChange:function(t){var e=t.detail,a=this.data.adBannerList;this.setData({currentIndex:e});var i=a[e]||{},n=this.bannerAdParams(i),o=i.adId;o&&-1===this.exposedBannerAd.indexOf(o)&&((0,r.onReport)(this.reportKeys.viewKey,n),!0===i.isUploadToExternal&&this.reportThirdPartyBanner(i),this.exposedBannerAd.push(o))},onImgClick:function(t){var e=t.detail,i=this.bannerAdParams(e);(0,r.onReport)(this.reportKeys.clickKey,i);var n=e||{},o=n.turnType,s=n.turnUrl,d=n.turnAppId,p=this.handleLinkUrl(s);setTimeout((function(){(0,a.jumpUrl)({turnType:o,turnUrl:p,turnAppId:d})}),200)},onSwiperCreated:function(){var t=this.data.adBannerList;if(t&&t.length){var r=t[0]||{};this.reportFirstBanner(r),!0===r.isUploadToExternal&&this.reportThirdPartyBanner(r);var e=r.adId;e&&this.exposedBannerAd.push(e)}},reportFirstBanner:function(t){var e=this.bannerAdParams(t);(0,r.onReport)(this.reportKeys.viewKey,e)},reportThirdPartyBanner:function(t){var e=t.adId,a=t.pvUploadUrl,i=void 0===a?"":a;if(e&&-1===this.exposedBannerAd.indexOf(e)&&i){var n=this.bannerAdParams(t)||{},o=n.catOpts;(void 0===o?{}:o).pvUploadUrl=i,(0,r.onReport)(this.reportKeys.thirdPartyKey,n),this.setData({thirdpartyReportUrl:i})}},bannerAdParams:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=r.adId,a=void 0===e?"":e,i=this.data.config.env,n=this.getReportBizParam(a);return t(t(t({},this.data.commonReportData),{},{biz_param:JSON.stringify(n)},r),{},{env:i})}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/ad-banner/index.js'});require("finance-ext/components/ad-banner/index.js");