$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'品牌'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'onScroll'])
Z([3,'pageScroll newCarScroll'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'current']])
Z(z[0])
Z([[7],[3,'pageHeight']])
Z([[7],[3,'listBrandShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./publicPackage/pages/selectMotoBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
var bSD=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,bSD)
var oTD=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oTD)
var xUD=_mz(z,'scroll-view',['bindscroll',6,'class',1,'hidden',2,'scrollIntoView',3,'scrollY',4,'style',5],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,12,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
_(r,xUD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectMotoBrand/index.wxml'] = [$gwx1_XC_18, './publicPackage/pages/selectMotoBrand/index.wxml'];else __wxAppCode__['publicPackage/pages/selectMotoBrand/index.wxml'] = $gwx1_XC_18( './publicPackage/pages/selectMotoBrand/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectMotoBrand/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectMotoBrand/index.js";define("publicPackage/pages/selectMotoBrand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=u(require("../../../requests/request")),n=u(require("../../../utils/debounce.js")),o=u(require("../../../utils/throttle.js")),i=u(require("../../../utils/cache/cacheutil")),s=u(require("../../../utils/util")),c=require("../../../utils/ImageCommon.js");function u(t){return t&&t.__esModule?t:{default:t}}var l="",h=!1,d=!1,f=!1,p=!1;Page({data:{tabsHeight:0,pageHeight:"",networkAwait:!1,networkFailed:!1,current:"jump__moto_A",colorCurrent:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,anchorHide:!0,brandList:[],brandListTop:0,listBrandShow:!1,showForSale:!1},onLoad:function(t){this.setData(a({},t))},onShow:function(){var a=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:0===a.data.brandList.length&&a.getMotoInfo();case 2:case"end":return t.stop()}}),e)})))()},getNetWork:function(){return new Promise((function(t){wx.getNetworkType({success:function(e){"none"===e.networkType?t(!1):t(!0)}})}))},onReload:(0,n.default)((function(){var t=this;this.setData({networkFailed:!1,brandList:[]},(function(){t.getMotoInfo()}))}),300),getMotoInfo:function(){var a=this;return e(t().mark((function e(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.getNetWork();case 2:if(t.sent){t.next=6;break}return a.setData({networkFailed:!0}),t.abrupt("return");case 6:return l="",a.__scrollTo=(0,o.default)(a._scrollTo,100,{}),a.__onScroll=(0,o.default)(a._onScroll,100,{}),t.next=11,a.getBrandList();case 11:(r=wx.createSelectorQuery().in(a)).select(".list-brand").boundingClientRect(),r.exec((function(t){if(t&&t.length){if(!t[0]||!t[0].top)return;a.setData({brandListTop:t[0].top||0})}})),a.__loaded=!0;case 15:case"end":return t.stop()}}),e)})))()},getBrandList:function(){var a=arguments,n=this;return e(t().mark((function e(){var o,s,u,l,h,d,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=a.length>0&&void 0!==a[0]&&a[0],s=n.data.showForSale,!n.setCacheData(s)){t.next=4;break}return t.abrupt("return");case 4:return t.prev=4,t.next=7,r.default.getMotoNewAllBrandList({data:{}});case 7:if(0!==(u=t.sent).returncode){t.next=21;break}if(l=[],h=u.result,d=[],h.brandlist.map((function(t){l.includes(t.firstletter)||(l.push(t.firstletter),d.push({firstletter:t.firstletter,branditems:[]})),d.map((function(e){t.firstletter===e.firstletter&&e.branditems.push(t)}))})),d=d.map((function(t){return t.branditems=t.branditems.map((function(t){return t.logo=c.ImageCommon.ConvartImage(t.logo,"80x80_q100_"),t})),t})),console.log(d,"lists"),f=l,s?(i.default.put(i.default.MotoNewCarForSaleBrandList,d,46800),i.default.put(i.default.MotoNewCarForSaleAlphabet,f,46800)):(i.default.put(i.default.MotoNewCarBrandList,d,46800),i.default.put(i.default.MotoNewCarAlphabet,f,46800)),!o){t.next=20;break}return n.setData({brandList:d}),t.abrupt("return");case 20:n.setData({brandList:d,alphabet:f,current:"jump__moto_".concat(f[0])},(function(){n.contentPosition()}));case 21:t.next=26;break;case 23:t.prev=23,t.t0=t.catch(4),console.log(t.t0);case 26:case"end":return t.stop()}}),e,null,[[4,23]])})))()},setCacheData:function(t){var e=this;return t&&h?(this.setData({brandList:h,alphabet:f},(function(){e.contentPosition()})),!0):!t&&d?(this.setData({brandList:d,alphabet:p},(function(){e.contentPosition()})),!0):(h=wx.getStorageSync(i.default.MotoNewCarForSaleBrandList).data,d=wx.getStorageSync(i.default.MotoNewCarBrandList).data,f=wx.getStorageSync(i.default.MotoNewCarForSaleAlphabet).data,p=wx.getStorageSync(i.default.MotoNewCarAlphabet).data,!1)},contentPosition:function(){var t=this;setTimeout((function(){var e=t.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}),500)},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data.brandListTop,r=this.data,n=r._tops,o=r.alphabet,i=r.anchorHide,s=e+r.tabsHeight;i&&s>300&&this.setData({anchorHide:!1}),!i&&s<300&&this.setData({anchorHide:!0});var c="";if(s<n[0])c=o[0];else for(var u=0,l=n.length;u<l-1;u++)s>=n[u]&&s<n[u+1]&&(c=o[u]);c||(c=o[o.length-1]),c!=r.colorCurrent&&this.setData({colorCurrent:"".concat(c)}),s>=a?this.setData({listBrandShow:!0}):this.setData({listBrandShow:!1})},intoViewStart:function(t){l&&clearTimeout(l),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data,a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var r=Math.floor((a-e._anchorTop)/e._anchorItemH),n=e.alphabet[r];n!=e.current&&this.setData({current:"jump__moto_".concat(n),colorCurrent:"".concat(n),touching:!0,listBrandShow:!0})}},intoViewEnd:function(){var t=this;l=setTimeout((function(){clearTimeout(l),t.data.touching=!1,t.setData({touching:!1})}),1e3)},tapBrandItem:(0,n.default)((function(t){var e=t.currentTarget.dataset.item,a=e.id,r=e.name,n=e.logo,o=s.default.setQueryParam({selectPage:"moto",id:a,name:r,logo:n,openFrom:this.data.openFrom});wx.navigateTo({url:"/car-package/pages/moto-list/index".concat(o)})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectMotoBrand/index.js'});require("publicPackage/pages/selectMotoBrand/index.js");