$gwx12_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_45 || [];
function gz$gwx12_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'container flex-column-between'])
Z([1,true])
Z(z[4])
Z([3,'服务网点'])
Z([3,'selectCity'])
Z([3,'location flex-row-between'])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z(z[4])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'inquiryClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'list'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无服务网点信息'])
Z([3,'已到底部，去看看其他内容'])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
Z([3,'switchCity'])
Z([3,'selectCityId'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_45=true;
var x=['./factory-package/pages/servicenet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_45_1()
var lYO=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,lYO)
var aZO=_n('view')
_rz(z,aZO,'class',3,e,s,gg)
var t1O=_mz(z,'app-navigation',['back',4,'home',1,'title',2],[],e,s,gg)
_(aZO,t1O)
var e2O=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,9,e,s,gg)){b3O.wxVkey=1
}
b3O.wxXCkey=1
_(aZO,e2O)
var o4O=_mz(z,'scroll-view',['bindscrolltolower',10,'class',1,'scrollY',2],[],e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',13,e,s,gg)
var f7O=_v()
_(x5O,f7O)
var c8O=function(o0O,h9O,cAP,gg){
var lCP=_mz(z,'outlets-card',['bind:inquiry',16,'data-index',1,'item',2,'pageName',3],[],o0O,h9O,gg)
_(cAP,lCP)
return cAP
}
f7O.wxXCkey=4
_2z(z,14,c8O,e,s,gg,f7O,'item','index','index')
var o6O=_v()
_(x5O,o6O)
if(_oz(z,20,e,s,gg)){o6O.wxVkey=1
var aDP=_n('listNodata')
_rz(z,aDP,'text',21,e,s,gg)
_(o6O,aDP)
}
else{o6O.wxVkey=2
var tEP=_mz(z,'app-load-more',['endText',22,'loadEnd',1],[],e,s,gg)
_(o6O,tEP)
}
o6O.wxXCkey=1
o6O.wxXCkey=3
o6O.wxXCkey=3
_(o4O,x5O)
_(aZO,o4O)
_(r,aZO)
var eFP=_mz(z,'select-city',['bind:select',24,'id',1],[],e,s,gg)
_(r,eFP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = [$gwx12_XC_45, './factory-package/pages/servicenet/index.wxml'];else __wxAppCode__['factory-package/pages/servicenet/index.wxml'] = $gwx12_XC_45( './factory-package/pages/servicenet/index.wxml' );
	;__wxRoute = "factory-package/pages/servicenet/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/servicenet/index.js";define("factory-package/pages/servicenet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=d(require("../../../service/location")),n=d(require("../../../utils/debounce")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),o=d(require("../../utils/util")),c=require("../../utils/constLinkIds");function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}function d(e){return e&&e.__esModule?e:{default:e}}Page({data:{brandId:0,factoryId:0,dealer:{list:[],pageIndex:1,pageSize:5,pageEnd:!1},networkAwait:!0,networkFailed:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_servicenet_pv",e);var r=e.brandId,a=e.factoryId;this.setData({brandId:r,factoryId:a},(function(){t.getLocation()}))},onReload:function(){var e=this,t=this.options,r=t.brandId,a=t.factoryId;this.setData({brandId:r,factoryId:a,networkAwait:!0,networkFailed:!1},(function(){e.getLocation()}))},onReachBottom:function(e){var a=this,n=this.data.dealer,i=n.pageEnd,o=n.pageIndex;i||this.setData({"dealer.pageEnd":!1,"dealer.pageIndex":o+1},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.DealerNetwork();case 2:case"end":return e.stop()}}),e)}))))},selectCity:(0,n.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_selcity_click"),this.selectComponent("#selectCityId").showLayer()}),300),switchCity:(0,n.default)((function(e){var a=this,n=e.detail;this.setData({"cityInfo.cityid":n.homeCityId,"cityInfo.cityname":n.cityName},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.selectComponent("#selectCityId").hideLayer(),e.next=3,a.DealerNetwork(0);case 3:case"end":return e.stop()}}),e)}))))}),300),inquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.index,r=this.data,a=r.brandId,n=r.factoryId;getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_drive_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{position:t,brandid:a,factoryid:n,linkid:c.FACTORY_HOME_BEAN_SERVICE_LINKID});var i=o.default.setObj2UrlString({brandId:a,factoryId:n,linkId:c.FACTORY_HOME_BEAN_SERVICE_LINKID});wx.navigateTo({url:"/factory-package/pages/test-drive/index?".concat(i)})}),300),getLocation:function(){var e=this;return r(t().mark((function n(){var i;return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,a.default.getArea();case 2:i=n.sent,e.setData({cityInfo:i},r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.DealerNetwork(0);case 2:case"end":return t.stop()}}),r)}))));case 4:case"end":return n.stop()}}),n)})))()},DealerNetwork:function(){var a=arguments,n=this;return r(t().mark((function r(){var o,c,s,d,u,l,f,p,v,y,I,_,h,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=a.length>0&&void 0!==a[0]?a[0]:1,c=n.data,s=c.brandId,d=c.factoryId,u=c.cityInfo,l=u.cityid,f=u.latitude,p=u.longitude,v=c.dealer,y=v.list,I=v.pageIndex,_=v.pageSize,o||n.setData({"dealer.pageIndex":1,"dealer.list":[],"dealer.pageEnd":!1}),t.prev=3,t.next=6,i.getOpenSeriesDealerList({brandId:s,factoryId:d,cityId:l||110100,lon:p,lat:f,pageIndex:I,pageSize:_});case 6:h=t.sent,(g=h.result.list).map((function(e){e.distance=e.distance>1e3?"999km+":e.distance.toFixed(2)+"km"})),n.setData({"dealer.list":[].concat(e(n.data.dealer.list),e(g)),"dealer.pageEnd":g.length<_,networkFailed:!1},(function(){n.serviceObserverInquiry()})),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(3),console.log("error",t.t0),n.setData({"dealer.list":y,"dealer.pageEnd":!0,networkFailed:!0});case 16:return t.prev=16,n.setData({networkAwait:!1}),t.finish(16);case 19:case"end":return t.stop()}}),r,null,[[3,12,16,19]])})))()},serviceObserverInquiry:function(){var e=this.data,t=e.brandId,r=e.factoryId;this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".inquiry__observer",(function(e){if(0!=e.intersectionRatio){var a=e.dataset.index;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{position:a,brandid:t,factoryid:r,linkid:c.FACTORY_HOME_BEAN_SERVICE_LINKID})}}))}});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/servicenet/index.js'});require("factory-package/pages/servicenet/index.js");