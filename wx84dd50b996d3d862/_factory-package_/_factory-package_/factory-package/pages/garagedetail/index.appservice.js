$gwx12_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_40 || [];
function gz$gwx12_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'seriesName']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_40=true;
var x=['./factory-package/pages/garagedetail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_40_1()
var b5M=e_[x[0]].i
_ai(b5M,x[1],e_,x[0],1,1)
var o6M=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o6M)
var x7M=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,x7M)
var o8M=_n('view')
_rz(z,o8M,'hidden',6,e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,7,e,s,gg)){f9M.wxVkey=1
var c0M=_n('app-nodata')
_(f9M,c0M)
}
else{f9M.wxVkey=2
var hAN=_v()
_(f9M,hAN)
var oBN=_oz(z,9,e,s,gg)
var cCN=_gd(x[0],oBN,e_,d_)
if(cCN){
var oDN=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hAN.wxXCkey=3
cCN(oDN,oDN,hAN,gg)
gg.f=cur_globalf
}
else _w(oBN,x[0],5,207)
}
f9M.wxXCkey=1
f9M.wxXCkey=3
_(r,o8M)
var lEN=_n('app-privacy-setting')
_rz(z,lEN,'id',10,e,s,gg)
_(r,lEN)
b5M.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = [$gwx12_XC_40, './factory-package/pages/garagedetail/index.wxml'];else __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = $gwx12_XC_40( './factory-package/pages/garagedetail/index.wxml' );
	;__wxRoute = "factory-package/pages/garagedetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/garagedetail/index.js";define("factory-package/pages/garagedetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../utils/debounce")),n=u(require("../../wxParse/wxParse.js")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=d(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),s=u(require("../../utils/util")),o=require("../../utils/constLinkIds");function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(d=function(e){return e?r:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}Page({data:{brandId:0,factoryId:0,seriesId:0,seriesName:"",seriesPic:"",networkAwait:!0,networkFailed:!1,isNoData:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_factory_garagedetail_pv",e),this.setData({brandId:e.brandId,factoryId:e.factoryId,seriesId:e.seriesId},(function(){t.getSeriesDetail()}))},onReload:function(){var e=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.options,e.setData({brandId:a.brandId||0,factoryId:a.factoryId||0,seriesId:a.seriesId||0,networkAwait:!0,networkFailed:!1},(function(){e.getSeriesDetail()}));case 2:case"end":return t.stop()}}),r)})))()},getSeriesDetail:function(){var a=this;return r(t().mark((function r(){var s,d,u,c,l,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data,d=s.brandId,u=s.factoryId,c=s.seriesId,t.prev=1,t.next=4,i.getOpenSeriesDetail({seriesId:c});case 4:if((l=t.sent).result){t.next=7;break}throw l;case 7:if(f=l.result.seriesDetail){t.next=11;break}return a.setData({isNoData:!0,networkAwait:!1}),t.abrupt("return");case 11:n.default.wxParse("article","html",f,a,0),a.setData(e(e({},l.result),{},{brandId:d||l.result.brandId,factoryId:u||l.result.factoryId,networkAwait:!1})),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{brandid:d,factoryid:u,seriesid:c,linkid:o.FACTORY_GARAGEINDEX_DETAIL_LINKID}),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(1),console.error(t.t0),a.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return t.stop()}}),r,null,[[1,16]])})))()},yysjTap:(0,a.default)((function(e){var t=this.data,r=t.brandId,a=t.factoryId,n=t.seriesId;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{brandid:r,factoryid:a,seriesid:n,linkid:o.FACTORY_GARAGEINDEX_DETAIL_LINKID});var i=s.default.setObj2UrlString({brandId:r,factoryId:a,seriesId:n,linkId:o.FACTORY_GARAGEINDEX_DETAIL_LINKID});wx.navigateTo({url:"/factory-package/pages/test-drive/index?".concat(i)})}),300),configTap:(0,a.default)((function(e){var t=this.data.seriesId;wx.navigateTo({url:"/car-package/pages/series-config/index?seriesid=".concat(t)})}),300)});
},{isPage:true,isComponent:true,currentFile:'factory-package/pages/garagedetail/index.js'});require("factory-package/pages/garagedetail/index.js");