$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z([[7],[3,'navigationBackground']])
Z([[7],[3,'navBarTheme']])
Z([3,'container-box'])
Z([a,[3,'padding-top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'recommendedClick'])
Z([3,'recommended-item'])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([[6],[[7],[3,'item']],[3,'dealerId']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'seriesList']],[1,0]],[3,'seriesId']])
Z([3,'recommend-dealer-right'])
Z([3,'recommend-dealer-address'])
Z([[6],[[6],[[7],[3,'item']],[3,'localtion']],[3,'distance']])
Z(z[16])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tages']],[[6],[[6],[[7],[3,'item']],[3,'tages']],[3,'length']]])
Z([3,'recommend-dealer-cnt'])
Z([[6],[[7],[3,'item']],[3,'seriesListLength']])
Z([[6],[[7],[3,'item']],[3,'showMore']])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./dealerActivity/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_mz(z,'app-navigation',['back',1,'background',1,'iconTheme',2],[],e,s,gg)
_(xC,oD)
var fE=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'view',['bindtap',9,'class',1,'data-appid',2,'data-dealerid',3,'data-seriesid',4],[],lK,oJ,gg)
var bO=_n('view')
_rz(z,bO,'class',14,lK,oJ,gg)
var xQ=_n('view')
_rz(z,xQ,'class',15,lK,oJ,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,16,lK,oJ,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,17,lK,oJ,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,xQ)
var oP=_v()
_(bO,oP)
if(_oz(z,18,lK,oJ,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(eN,bO)
var cT=_n('view')
_rz(z,cT,'class',19,lK,oJ,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,lK,oJ,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,21,lK,oJ,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(eN,cT)
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,7,cI,e,s,gg,oH,'item','index','index')
var hG=_v()
_(fE,hG)
if(_oz(z,22,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dealerActivity/pages/index/index.wxml'] = [$gwx11_XC_1, './dealerActivity/pages/index/index.wxml'];else __wxAppCode__['dealerActivity/pages/index/index.wxml'] = $gwx11_XC_1( './dealerActivity/pages/index/index.wxml' );
	;__wxRoute = "dealerActivity/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="dealerActivity/pages/index/index.js";define("dealerActivity/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../service/location.js"))&&e.__esModule?e:{default:e},n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=r(t);if(a&&a.has(e))return a.get(e);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=n?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(i,s,o):i[s]=e[s]}i.default=e,a&&a.set(e,i);return i}(require("../../../utils/dealerListApi"));function r(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(r=function(e){return e?a:t})(e)}Page({data:{tabIsFixed:!1,navigationBackground:"transparent",city:{},bannerList:[],bannerIndex:0,list:[],latitude:0,longitude:0},onLoad:function(){var e=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({navigationBarHeight:getApp().globalData.navigationBarHeight+14}),t.next=3,i.default.getArea();case 3:n=t.sent,console.log("列表页城市=======>",n),e.setData({latitude:n.placeholder?0:n.latitude,longitude:n.placeholder?0:n.longitude,city:{cityid:n.cityid,cityname:n.cityname}},(function(){e.getBanner(),e.getDealerList()})),getApp().AH_STAT.Event.stat("evt","pv","zfb_jh_first_page_pv");case 7:case"end":return t.stop()}}),a)})))()},onShow:function(){var e=this;if(this.data.seledCity){if(this.data.city.cityid==this.data.seledCity.cityid)return;this.setData({city:this.data.seledCity},(function(){e.data.seledCity=null,e.getDealerList()}))}},onPageScroll:function(e){var t=0;try{t=e.scrollTop}catch(e){}var a=this.data.tabIsFixed;t>=getApp().globalData.navigationBarHeight&&!a&&this.setData({navigationBackground:"#fc7a55",navigationTitle:"",tabIsFixed:!0}),t<getApp().globalData.navigationBarHeight&&a&&this.setData({navigationBackground:"transparent",navigationTitle:"",tabIsFixed:!1})},selectCityCick:function(){wx.navigateTo({url:"/dealerActivity/pages/selectCity/index"})},getBanner:function(){var e=this;return a(t().mark((function a(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.getBanners();case 2:i=t.sent,console.log("getBanner",i),0==i.returncode&&e.setData({bannerList:i.result});case 5:case"end":return t.stop()}}),a)})))()},swiperChange:function(e){var t=e.detail.current;this.setData({bannerIndex:t})},getDealerList:function(){var e=this;return a(t().mark((function a(){var i,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i={},e.data.latitude&&(i.sortType=2,i.lat=e.data.latitude,i.lng=e.data.longitude),t.next=4,n.getDealerList({data:{cityId:e.data.city.cityid}});case 4:0==(r=t.sent).returncode&&(r.result.forEach((function(t){t.dealerImageUrl=e.handleImgUrl(t.dealerImageUrl),t.localtion.distance&&(t.localtion.distance=t.localtion.distance>50?"":t.localtion.distance.toFixed(2)),t.seriesList&&t.seriesList.length&&(t.seriesListLength=t.seriesList.length,t.seriesList.forEach((function(e){e.minGuidePrice=(e.minGuidePrice/1e4).toFixed(2)})),t.seriesList.length>4&&(t.seriesList=t.seriesList.splice(0,4),t.showMore=!0))})),e.setData({list:r.result}));case 6:case"end":return t.stop()}}),a)})))()},handleImgUrl:function(e){return e&&"http"!=e.substr(0,4)&&(e="https:"+e),e},recommendedClick:function(e){console.log("e",e);var t=e.currentTarget.dataset,a=t.appid,i=t.seriesid,n=t.dealerid;getApp().AH_STAT.Event.stat("evt","click","zfb_jh_dealer_click"),a?wx.navigateToMiniProgram({appId:a,path:"pages/index/index?pvareaid=6859459&seriesid=".concat(i),extraData:{auto_open_from:"auto_dealer_zfbapp"}}):wx.navigateToMiniProgram({appId:"wx9f9da300a2c4531c",path:"dealer-shop/pages/index/index?pvareaid=6859459&dealerId=".concat(n)})},swiperTap:function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","zfb_jh_banner_click"),2==t.bannerType?t.appId&&wx.navigateToMiniProgram({appId:t.appId,path:t.jumpUrl,query:{auto_open_from:"auto_dealer_zfbapp"}}):t.jumpUrl&&wx.navigateTo({url:"/dealerActivity/pages/h5/h5?url=".concat(encodeURIComponent(t.jumpUrl))})},otherCick:function(){getApp().AH_STAT.Event.stat("evt","click","zfb_jh_first_page_othercity_click"),this.selectCityCick()}});
},{isPage:true,isComponent:true,currentFile:'dealerActivity/pages/index/index.js'});require("dealerActivity/pages/index/index.js");