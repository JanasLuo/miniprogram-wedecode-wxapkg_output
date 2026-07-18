$gwx_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_108 || [];
function gz$gwx_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'swipers']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_108=true;
var x=['./pages/home/component/news-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_108_1()
var oR2=_v()
_(r,oR2)
if(_oz(z,0,e,s,gg)){oR2.wxVkey=1
}
oR2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/news-swiper/index.wxml'] = [$gwx_XC_108, './pages/home/component/news-swiper/index.wxml'];else __wxAppCode__['pages/home/component/news-swiper/index.wxml'] = $gwx_XC_108( './pages/home/component/news-swiper/index.wxml' );
	;__wxRoute = "pages/home/component/news-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/news-swiper/index.js";define("pages/home/component/news-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../requests/request.js")),t=s(require("../../../../utils/debounce.js")),i=s(require("../../../../utils/util.js")),a=require("../../../../utils/ImageCommon.js");function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{tabName:{type:String,observer:"getFeedSwipers"}},data:{swipers:[],currentIndex:0,isShowSwiper:!1},pageLifetimes:{show:function(){if(this.data.swipers.length>0){var e=this.data.currentIndex;try{this.exposureEvent(e),this.sightEvent(this.data.swipers[e])}catch(e){}this.setData({isShowSwiper:!0})}},hide:function(){this.setData({isShowSwiper:!1})}},methods:{refreshSwipers:(0,t.default)((function(){this.getFeedSwipers("news")}),300),getFeedSwipers:function(e,t){e&&"news"===e&&this.setData({isShowSwiper:!0}),e&&"news"==e?this.data.swipers.length>0&&e===t||this.getOriginalSwipers():this.setData({isShowSwiper:!1})},getOriginalSwipers:function(){var t=this,i=this,s={data:{pid:90100035,resourceids:90100035,version:1,source:"miniapp",requestid:"www",number:10,operation:0,userid:0,uuid:getApp().globalData.openid||0,include:"1"}};e.default.getHomeRecommendList(s).then((function(e){if(0===e.returncode&&e.result.itemlist.length>0){var s=e.result.itemlist.map((function(e){switch(e.AppImg&&(e.AppImg=a.ImageCommon.ConvartImage(e.AppImg,"700x0_")),e.Img&&(e.Img=a.ImageCommon.ConvartImage(e.Img,"700x0_")),e.pic&&(e.pic=a.ImageCommon.ConvartImage(e.pic,"700x0_")),parseInt(e.biztype)){case 1:e.Url="/detailpackage/pages/original-article/index?objectid=".concat(e.bizid);break;case 3:e.Url="/detailpackage/pages/original-video/index?objectid=".concat(e.bizid);break;case 10:e.Url="/detailpackage/pages/original-pics/index?objectid=".concat(e.bizid);break;case 610048:e.Url="/tool-package/pages/live-room/index?objectid=".concat(e.bizid)}return e}));i.setData({swipers:s,currentIndex:0},(function(){try{getApp().ah_stat().Event.stat("evt","show","auto_home_original_banner_show","banner-0"),getApp().ah_stat().Event.stat("evt","show","operation_req_show")}catch(e){}t.sightEvent(s[0])}))}})).catch((function(){}))},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:t});try{this.exposureEvent(t),this.sightEvent(this.data.swipers[t])}catch(e){}if(this.data.isShowSwiper&&this.data.swipers[t].rdpvurls){if(this.data.swipers[t].isReport)return;this.data.swipers[t].isReport=!0,i.default.adRequert(this.data.swipers[t].rdpvurls)}},exposureEvent:function(e){try{getApp().ah_stat().Event.stat("evt","show","auto_home_original_banner_show","banner-".concat(e))}catch(e){}},sightEvent:function(e){try{1===e.From&&e.exposeextObj&&getApp().ah_stat().Event.stat("evt","show","operation_sight_show",e.exposeextObj)}catch(e){}},clickEvent:function(e){try{1===e.From&&e.exposeextObj&&getApp().ah_stat().Event.stat("evt","click","operation_click",e.exposeextObj)}catch(e){}},clickEventTab:function(e){try{getApp().ah_stat().Event.stat("evt","click","auto_home_original_banner_click","banner-".concat(e))}catch(e){}},tapSwiper:(0,t.default)((function(e){var t=e.currentTarget.dataset,a=t.item,s=t.index;if(this.clickEvent(a),this.clickEventTab(s),10==a.Type){var r=encodeURIComponent(a.Url);return i.default.adRequert(a.reports),void wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(r)})}if(2==a.From){try{var n=a.reportPoint,o=JSON.stringify({index:s,name:a.SweetName});getApp().ah_stat().Event.stat("evt","click",n,o)}catch(e){console.warn(e)}return a.JumpTo=a.Url,void i.default.sweetJumpToNext(a)}wx.navigateTo({url:a.Url})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/news-swiper/index.js'});require("pages/home/component/news-swiper/index.js");