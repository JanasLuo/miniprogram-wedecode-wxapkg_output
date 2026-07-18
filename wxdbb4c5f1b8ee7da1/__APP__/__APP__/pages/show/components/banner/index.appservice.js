$gwx_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_70 || [];
function gz$gwx_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_70=true;
var x=['./pages/show/components/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_70_1()
var c4DB=_v()
_(r,c4DB)
if(_oz(z,0,e,s,gg)){c4DB.wxVkey=1
}
c4DB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/banner/index.wxml'] = [$gwx_XC_70, './pages/show/components/banner/index.wxml'];else __wxAppCode__['pages/show/components/banner/index.wxml'] = $gwx_XC_70( './pages/show/components/banner/index.wxml' );
	;__wxRoute = "pages/show/components/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/banner/index.js";define("pages/show/components/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(a,i){try{var o=e[a](i),s=o.value}catch(t){return void r(t)}if(!o.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}var r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},n=t(require("../../../../scripts/show/activity")),a=t(require("../../../../scripts/show/user")),i=getApp(),o={indicatorDots:!0,autoplay:!0,circular:!0,interval:5e3,duration:500,current:0,indicatorColor:"rgba(221,221,221,.5)",activeColor:"rgba(221,221,221,1)"},s=/ios/i.test(wx.getSystemInfoSync().system);i.MovieComponent({externalClasses:["custom-banner"],properties:{positionId:{type:Number,value:0,observer:function(){this.autoReport=!0,this.init()}},projectId:{type:Number,value:0},order_id:{type:Number,value:0},mc_id:{type:String,value:""},mv_id:{type:String,value:""},bannerType:{type:String,value:"list"}},data:{bannerList:[],swiperOptions:r({},o)},pageLifetimes:{show:function(){this.autoReport=!0},hide:function(){this.autoReport=!1}},ready:function(){this.init()},methods:{init:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.user=(0,a.default)(i.$user)||{},e.next=3,t.getLocation();case 3:t.fetchMyShowPositions(t.data.positionId,t.data.projectId);case 4:case"end":return e.stop()}}),e,t)})))()},initBanner:function(){this.setData({swiperOptions:r({},o,{indicatorDots:this.data.bannerList&&this.data.bannerList.length>1})})},getLionConfig:function(t){var r=this;return e(regeneratorRuntime.mark((function e(){var n,a,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.request().get("/maoyansh/myshow/ajax/config/maoyan-show-m-web.frontEnd.config.orderBannerExcludeProjectIdList").host().end().then((function(t){return t.body}));case 3:if(n=e.sent,a=n.data,!((o=JSON.parse(a||""))&&o.projectIdList&&o.projectIdList.includes(+t))){e.next=9;break}return r.setData({bannerList:[]}),e.abrupt("return",!1);case 9:return e.abrupt("return",!0);case 12:return e.prev=12,e.t0=e.catch(0),e.abrupt("return",!0);case 15:case"end":return e.stop()}}),e,r,[[0,12]])})))()},fetchMyShowPositions:function(t,r){var n=this;return e(regeneratorRuntime.mark((function e(){var a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getLionConfig(r);case 2:if(e.sent){e.next=5;break}return e.abrupt("return");case 5:return Array.isArray(t)&&(t=t.join(",")),a={sellChannel:7,token:n.user.token,uuid:i.$uuidV2,cityId:n.data.city?n.data.city.id:0,os:s?1:2,clientType:6,positionIds:t,projectId:r},e.abrupt("return",i.request().get("/maoyansh/myshow/ajax/position/detail").query(a).end().then((function(t){return t.body})).then((function(t){var e=t.data;if(200!==t.code)return[];e.forEach((function(t){var e=t.positionId;t.adVOList=n.formatPositionItem(t.adVOList),t.adVOList.forEach((function(t,r){var a=t.positonType,i=t.mainContent;t.positionId=e;var o="";"2"===a?o=i:"1"===a&&(o="/pages/show/detail/index?id="+i),t.jumpUrl=o,n.data.mv_id&&(t.viewDataSeed={bid:n.data.mv_id,custom:{index:r,order_id:n.data.order_id,city_id:n.data.city?n.data.city.id:0,performance_id:n.data.positionId,material_id:t.materialId}}),n.data.mc_id&&(t.dataSeed={bid:n.data.mc_id,custom:{index:r,order_id:n.data.order_id,city_id:n.data.city?n.data.city.id:0,performance_id:n.data.positionId,material_id:t.materialId}})}))}));var r=((e||[])[0]||{}).adVOList||[];n.setData({bannerList:r}),n.initBanner()})).catch((function(t){n.setData({bannerList:[]})})));case 8:case"end":return e.stop()}}),e,n)})))()},getLocation:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,a,o,s,u,c,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((r=i.models.location.get()||{}).city||r.locationCity){e.next=4;break}return e.next=4,i.models.location.fetch();case 4:if(n=t.data.city,a=i.$location,o=a.city,a.address,s=a.latitude,u=a.longitude,c=a.locationCity,(d=o||c||{}).lat=s,d.lng=u,!n||n.id!=d.id){e.next=11;break}return e.abrupt("return");case 11:t.setData({city:d});case 12:case"end":return e.stop()}}),e,t)})))()},formatPositionItem:function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map((function(t,e){return(t.materialVOList||[]).forEach((function(e){t[e.key]=e.value})),t}))},clickDotAndJump:function(t){var e=(t.currentTarget.dataset||{}).index,r=(this.data.bannerList||{})[e]||{},a=r.dataSeed,i=r.jumpUrl;i&&(n.default.jumpPageOrWeb(i),a&&this.stats(a.bid,{custom:a.custom}))},onBannerChange:function(t){var e=(t.detail||{}).current,r=((this.data.bannerList||{})[e]||{}).viewDataSeed;this.autoReport&&r&&this.stats("view",r.bid,{custom:r.custom})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/banner/index.js'});require("pages/show/components/banner/index.js");