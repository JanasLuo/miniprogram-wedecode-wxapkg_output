$gwx_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_99 || [];
function gz$gwx_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'swipers']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_99=true;
var x=['./pages/home/component/feed-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_99_1()
var xUY=_v()
_(r,xUY)
if(_oz(z,0,e,s,gg)){xUY.wxVkey=1
}
xUY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/component/feed-swiper/index.wxml'] = [$gwx_XC_99, './pages/home/component/feed-swiper/index.wxml'];else __wxAppCode__['pages/home/component/feed-swiper/index.wxml'] = $gwx_XC_99( './pages/home/component/feed-swiper/index.wxml' );
	;__wxRoute = "pages/home/component/feed-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/component/feed-swiper/index.js";define("pages/home/component/feed-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=c(require("../../../../requests/request.js")),r=c(require("../../../../utils/debounce.js")),s=c(require("../../../../service/location.js")),n=c(require("../../../../utils/util.js")),o=require("../../../../utils/ImageCommon.js");function c(e){return e&&e.__esModule?e:{default:e}}Component({properties:{isShow:{type:Boolean,value:!1,observer:"getFeedSwipers"},tabName:{type:String,value:"",observer:"handleSwiperAutoPlay"}},data:{swipers:[],currentIndex:0,isShowSwiper:!1},pageLifetimes:{show:function(){var e=this;if(this.data.swipers.length>0){var t=this.data.currentIndex;this.setData({isShowSwiper:!0},(function(){try{e.exposureEvent(t),e.sightEvent(e.data.swipers[t])}catch(e){}}))}},hide:function(){this.setData({isShowSwiper:!1})}},methods:{handleSwiperAutoPlay:function(e){this.setData({isShowSwiper:"recommend"===e})},refreshSwipers:(0,r.default)((function(){this.getFeedSwipers("recommend")}),300),getFeedSwipers:function(e){e&&(this.data.swipers.length>0||this.getRecommendSwipers())},getRecommendSwipers:function(){var r=this;return a(e().mark((function a(){var c,p,u,h,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=r,e.next=3,s.default.getArea();case 3:return p=e.sent,u={data:{status:0,clientType:11,cid:"wxcar",sourcetype:"wxcarapp",city:p.cityid,opuserid:getApp().globalData.openid||0}},e.prev=5,e.next=8,i.default.getHeadSwiper(u);case 8:h=e.sent,d=h.result.map((function(e){return e.AppImg&&(e.AppImg=o.ImageCommon.ConvartImage(e.AppImg,"700x0_")),e.Img&&(e.Img=o.ImageCommon.ConvartImage(e.Img,"700x0_")),e.pic&&(e.pic=o.ImageCommon.ConvartImage(e.pic,"700x0_")),1===e.From&&e.exposeext?t(t({},e),{},{exposeextObj:JSON.parse(e.exposeext)}):e})),c.setData({swipers:d,currentIndex:0},(function(){try{r.exposureEvent(0),getApp().ah_stat().Event.stat("evt","show","operation_req_show")}catch(e){}r.sightEvent(d[0]),d.map((function(e){if(e.rdrqurls)try{n.default.adRequert(e.rdrqurls)}catch(e){}}))})),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(5);case 15:case"end":return e.stop()}}),a,null,[[5,13]])})))()},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:t});try{this.exposureEvent(t),this.sightEvent(this.data.swipers[t],t)}catch(e){}if(this.data.isShowSwiper&&this.data.swipers[t].rdpvurls){if(this.data.swipers[t].isReport)return;this.data.swipers[t].isReport=!0,n.default.adRequert(this.data.swipers[t].rdpvurls)}},exposureEvent:function(e){if(this.data.isShowSwiper)try{getApp().ah_stat().Event.stat("evt","show","auto_home_recommend_banner_show","banner-".concat(e))}catch(e){}},sightEvent:function(e,t){try{1===e.From&&e.exposeextObj&&getApp().ah_stat().Event.stat("evt","show","operation_sight_show",e.exposeextObj),2===e.From&&getApp().ah_stat().Event.stat("evt","show",e.ShowPoint,{index:t,name:e.Title})}catch(e){}},clickEvent:function(e){try{1===e.From&&e.exposeextObj&&getApp().ah_stat().Event.stat("evt","click","operation_click",e.exposeextObj)}catch(e){}},clickEventTab:function(e){this.data.tabName;try{getApp().ah_stat().Event.stat("evt","click","auto_home_recommend_banner_click","banner-".concat(e))}catch(e){}},tapSwiper:(0,r.default)((function(e){var t=e.currentTarget.dataset,a=t.item,i=t.index;if(this.clickEvent(a),this.clickEventTab(i),10==a.Type){var r=encodeURIComponent(a.Url);return n.default.adRequert(a.reports),void wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(r)})}if(2==a.From){try{var s=a.reportPoint,o={index:i,name:a.Title};getApp().ah_stat().Event.stat("evt","click",s,o)}catch(e){console.warn(e)}return a.JumpTo=a.Url,void n.default.sweetJumpToNext(a)}a.Url=function(e){var t=e;e.indexOf("view/home/video/show")>=0&&(t=e.indexOf("cjhtype=4")>=0?e.replace("view/home/video/show","detailpackage/pages/chejiahao-video/index"):e.replace("view/home/video/show","detailpackage/pages/original-video/index"));e.indexOf("view/home/live/show")>=0&&(t=e.replace("view/home/live/show","tool-package/pages/live-room/index"));e.indexOf("view/club/detail/detail")>=0&&(t=e.replace("view/club/detail/detail","detailpackage/pages/post-detail/index"));e.indexOf("view/article/show")>=0&&(t=e.indexOf("type=4")>=0?e.replace("view/article/show","detailpackage/pages/chejiahao-article/index"):e.replace("view/article/show","detailpackage/pages/original-article/index"));return t}(a.Url),wx.navigateTo({url:a.Url})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/home/component/feed-swiper/index.js'});require("pages/home/component/feed-swiper/index.js");