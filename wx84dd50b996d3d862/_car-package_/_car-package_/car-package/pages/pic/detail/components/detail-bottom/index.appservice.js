$gwx9_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_57 || [];
function gz$gwx9_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'specInfo']],[[2,'=='],[[6],[[7],[3,'specInfo']],[3,'specstate']],[1,40]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'specInfo']],[[2,'=='],[[6],[[7],[3,'specInfo']],[3,'specstate']],[1,0]]],[[2,'!'],[[6],[[7],[3,'specInfo']],[3,'canInquiry']]]])
Z([3,'black'])
Z([3,'handleChat'])
Z([3,'toInquiry'])
Z([[7],[3,'canInquiry']])
Z([[7],[3,'saleIMInfo']])
Z([[7],[3,'seriesPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_57=true;
var x=['./car-package/pages/pic/detail/components/detail-bottom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_57_1()
var ePT=_v()
_(r,ePT)
if(_oz(z,0,e,s,gg)){ePT.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){ePT.wxVkey=2
}
else{ePT.wxVkey=3
var bQT=_mz(z,'month-chat-bottom',['backgroundColor',2,'bind:chat',1,'bind:inquiry',2,'canInquiry',3,'saleIMInfo',4,'seriesPriceInfo',5],[],e,s,gg)
_(ePT,bQT)
}
ePT.wxXCkey=1
ePT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/pic/detail/components/detail-bottom/index.wxml'] = [$gwx9_XC_57, './car-package/pages/pic/detail/components/detail-bottom/index.wxml'];else __wxAppCode__['car-package/pages/pic/detail/components/detail-bottom/index.wxml'] = $gwx9_XC_57( './car-package/pages/pic/detail/components/detail-bottom/index.wxml' );
	;__wxRoute = "car-package/pages/pic/detail/components/detail-bottom/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/pic/detail/components/detail-bottom/index.js";define("car-package/pages/pic/detail/components/detail-bottom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=c(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=a?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(n,i,s):n[i]=e[i]}n.default=e,r&&r.set(e,n);return n}(require("../../../../../utils/api.js")),n=s(require("../../../../../../requests/request.js")),a=s(require("../../../../../../utils/debounce.js")),i=require("../../../../../../utils/getAccessIm");function s(e){return e&&e.__esModule?e:{default:e}}function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(c=function(e){return e?r:t})(e)}var u=getApp().AH_STAT,o="4|127|1837|0|206038|305368";Component({properties:{seriesId:{type:Number,value:0},specId:{type:Number,value:0,observer:"updateCompSpecInfo"},cityId:{type:Number,value:0,observer:"updateCompCityInfo"}},data:{linkid:"xs_wxapp_9999999999_XCCXYSP（DT）XDJ_0000_3t2M2U7U",canInquiry:!1,seriesPriceInfo:null,saleIMInfo:null,specid:"",cityid:"",uesdPriceText:""},lifetimes:{attached:function(){this.updateCompInfo()}},methods:{updateCompCityInfo:function(e,t){t?this.updateCompInfo():console.log("没有更新————城市")},updateCompSpecInfo:function(e,t){t?this.updateCompInfo():console.log("没有更新————车型")},updateCompInfo:function(){var r=this;return t(e().mark((function t(){var a,i,s,c,u,p,l,d,f,I,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data,i=a.seriesId,s=a.specId,c=a.cityId,console.log("更新组件内信息",s,c),s&&c){e.next=4;break}return e.abrupt("return");case 4:return u=0,e.prev=5,e.next=8,n.default.getBasicSpecInfo({data:{specid:s}});case 8:if(!(p=e.sent).returncode&&p.result){e.next=11;break}throw p;case 11:if(l=p.result,d=l.state,f=l.minprice,I={specstate:u=1*d,specprice:f,canInquiry:[20,30].includes(u)},!(d<=10)){e.next=24;break}return e.prev=15,e.next=18,n.default.getSpecIsInquirable({data:{specids:s,cityid:c,_sourceid:"spec_mini"}});case 18:0==(v=e.sent).returncode&&v.result&&v.result.rowcount&&(I.canInquiry=!0),e.next=24;break;case 22:e.prev=22,e.t0=e.catch(15);case 24:r.setData({specInfo:I}),e.next=30;break;case 27:e.prev=27,e.t1=e.catch(5),console.error("获取车型信息",e.t1);case 30:if(40!==u){e.next=34;break}return getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{seriesid:i,linkid:o}),r.getUsedCarPrice(),e.abrupt("return");case 34:r.getSaleIm(),r.getSpecFinalPrice();case 36:case"end":return e.stop()}}),t,null,[[5,27],[15,22]])})))()},getSpecFinalPrice:function(){var n=this;return t(e().mark((function t(){var a,i,s,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data,i=a.cityId,s=a.specId,e.prev=1,e.next=4,r.getSpecFinalPrice({carseriesid:0,specIds:s,cityId:i});case 4:0===(c=e.sent).returncode&&c.result&&((u=c.result.list[0])?n.setData({seriesPriceInfo:{seriesId:u.seriesId,specId:u.specId,mainTitle:u.mainTitle,lastMonthDealPriceFormat:u.lastMonthDealPriceFormat,subTitle:u.subTitle,rightsCount:u.bargainUV>1e4?(u.bargainUV/1e4).toFixed(0)+"万":u.bargainUV,buttonTitle:u.buttonTitle},canInquiry:u.lastMonthDealPrice>0}):n.setData({seriesPriceInfo:{},canInquiry:!1})),e.next=12;break;case 8:e.prev=8,e.t0=e.catch(1),console.error("车型成交价",e.t0),n.setData({seriesPriceInfo:{},canInquiry:!1});case 12:case"end":return e.stop()}}),t,null,[[1,8]])})))()},getUsedCarPrice:function(){var r=this;return t(e().mark((function t(){var a,i,s,c,u,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data,i=a.seriesId,s=a.cityId,c="",e.prev=2,e.next=5,n.default.getSeriesErshouPrice({data:{_appid:"car",seriesid:i,pid:1e3*parseInt(s/1e3),cid:s}});case 5:if(!(u=e.sent).returncode&&u.result){e.next=8;break}throw u;case 8:o=u.result.minprice,c="均价".concat(o,"万"),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(2),console.error(e.t0);case 15:r.setData({uesdPriceText:c});case 16:case"end":return e.stop()}}),t,null,[[2,12]])})))()},getSaleIm:function(){var r=this;return t(e().mark((function t(){var n,a,s,c,u,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data,a=n.specId,s=n.seriesId,c=n.cityId,u={specId:a,cityId:c,pageName:"picDetail",componentName:"picDetail-operateArea",seriesInfo:{seriesId:s}},e.next=4,(0,i.getSaleIm)(u);case 4:o=e.sent,r.setData({saleIMInfo:o});case 6:case"end":return e.stop()}}),t)})))()},sellCarTapClick:(0,a.default)(function(){var r=t(e().mark((function t(r){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=this.data.seriesId,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:n,linkid:o}),wx.navigateTo({url:"/package/tools/sellcar/index?linkId=".concat(o,"&seriesid=").concat(n)});case 3:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}()),usedCarTapClick:(0,a.default)(function(){var r=t(e().mark((function t(r){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=this.data.seriesId,getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_picture_detail_usedcars_click",{seriesid:n}),wx.navigateTo({url:"/usedcar-package/pages/list/index?linkid=".concat("4|127|1837|0|206036|305364","&seriesid=").concat(n)});case 3:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}()),handleChat:(0,a.default)((function(){var e=this.data.saleIMInfo;getApp().ah_stat().Event.stat("evt","click","auto_mini_series_picture_detail_im_click"),wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(e.h51v1Url))})}),300),toInquiry:(0,a.default)((function(){var e=this.data,t=e.seriesId,r=e.linkid,n=e.seriesPriceInfo.specId;getApp().inquiry({windowType:-1,linkid:r,seriesid:t,specid:n}),u.Event.stat("evt","click","auto_link_enter_click",{linkid:r,seriesid:t,specid:n})}),300)}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/pic/detail/components/detail-bottom/index.js'});require("car-package/pages/pic/detail/components/detail-bottom/index.js");