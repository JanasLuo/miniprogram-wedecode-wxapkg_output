$gwx12_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_11 || [];
function gz$gwx12_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'筛选城市'])
Z([3,'scroll__view__block'])
Z([[2,'||'],[[7],[3,'cityInfo']],[[6],[[7],[3,'cityInfo']],[3,'cityName']]])
Z([3,'onScroll'])
Z([3,'scroll__view'])
Z([a,[3,'into-target-'],[[7],[3,'currentLetter']]])
Z([1,true])
Z([1,false])
Z([[7],[3,'cityList']])
Z([3,'index'])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_11=true;
var x=['./factory-package/components/select-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_11_1()
var eLC=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',2,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
}
var xOC=_mz(z,'scroll-view',['enhanced',-1,'bindscroll',4,'class',1,'scrollIntoView',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var oPC=_v()
_(xOC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,11,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,9,fQC,e,s,gg,oPC,'item','index','index')
_(bMC,xOC)
oNC.wxXCkey=1
_(eLC,bMC)
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-city/index.wxml'] = [$gwx12_XC_11, './factory-package/components/select-city/index.wxml'];else __wxAppCode__['factory-package/components/select-city/index.wxml'] = $gwx12_XC_11( './factory-package/components/select-city/index.wxml' );
	;__wxRoute = "factory-package/components/select-city/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-city/index.js";define("factory-package/components/select-city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce")),n=u(require("../../../utils/throttle")),i=u(require("../../../service/location")),a=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=c(e);if(r&&r.has(t))return r.get(t);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if("default"!==a&&Object.prototype.hasOwnProperty.call(t,a)){var u=i?Object.getOwnPropertyDescriptor(t,a):null;u&&(u.get||u.set)?Object.defineProperty(n,a,u):n[a]=t[a]}n.default=t,r&&r.set(t,n);return n}(require("../../utils/api"));function c(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,r=new WeakMap;return(c=function(t){return t?r:e})(t)}function u(t){return t&&t.__esModule?t:{default:t}}var o=0,s=[],l=[],f="";Component({properties:{},data:{cityList:[],letterArray:[],currentLetter:"top",currentLetterIndex:0,touching:!1,_setLetter:!1,show:!1},methods:{showLayer:function(){this.setData({show:!0}),this.getCityGroup(),this.data.cityInfo||this.getCurrentCity()},hideLayer:function(){this.setData({show:!1})},getCurrentCity:function(){var r=this;return e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.default.getArea(!0);case 2:n=t.sent,r.setData({cityInfo:{homeCityId:n.cityid,cityName:n.cityname,latGaode:n.latitude,longGaode:n.longitude}});case 4:case"end":return t.stop()}}),e)})))()},currentCityTap:(0,r.default)(e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.showLoading({title:"loading"}),this.getCurrentCity(),wx.hideLoading();case 3:case"end":return t.stop()}}),e,this)}))),300),selectCurrentCityClick:(0,r.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_factory_selectcity_click"),this.triggerEvent("select",this.data.cityInfo)}),300),selectCity:(0,r.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_factory_selectcity_click");var e=t.currentTarget.dataset.item;this.triggerEvent("select",e)}),300),getCityGroup:function(){var r=this;return e(t().mark((function e(){var n,i,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.getOpenCityGroupList();case 3:n=t.sent,i=n.result,c=Object.keys(i).map((function(t){return t})),u=(u=Object.values(i)).map((function(t,e){return{letter:c[e],cityInfo:t}})),r.setData({letterArray:c,cityList:u},(function(){setTimeout((function(){r.letterElementData()}),200)})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),console.log(t.t0);case 14:case"end":return t.stop()}}),e,null,[[0,11]])})))()},letterElementData:function(){var t=this.data.letterArray,e=wx.createSelectorQuery().in(this);e.select("#into-target-top").boundingClientRect(),e.selectAll(".city__list__block__top").boundingClientRect(),e.select("#letter").boundingClientRect(),e.exec((function(e){e[0]&&(o=e[0].top),e[1]&&e[1].length>0&&(s=e[1].map((function(t){return t.top-60}))).unshift(e[0].top);var r=e[2].top;r-=18;for(var n=0,i=[],a=0;a<t.length;a++)n=r+=18,i[a]=n;l=i}))},onScroll:function(t){var e=this.data,r=e.touching,n=e._setLetter;if(!r&&!n){for(var i=t.detail.scrollTop+o,a=0,c=0;c<=s.length&&(a=c?c-1:c,!(i<s[c]));c++);this.setData({currentLetterIndex:a})}},clickLetter:function(t){var e=this;this.data._setLetter=!0;var r=this.data,n=r.letterArray,i=r.currentLetterIndex,a=t.currentTarget.dataset.index;if(i!=a){var c=n[a];this.setData({currentLetterIndex:a,currentLetter:c},(function(){setTimeout((function(){e.data._setLetter=!1}),100)}))}},touchStart:function(t){f&&clearTimeout(f),this.data.touchStart=!0},touchMove:(0,n.default)((function(t){this.data.touchStart=!1,this.data.touching=!0;for(var e,r=this.data,n=r.currentLetterIndex,i=r.letterArray,a=t.changedTouches[0].clientY,c=0;c<l.length;c++)a>=l[c]&&(e=c);(e||0===e)&&e!=n&&this.setData({currentLetterIndex:e,currentLetter:i[e]})}),50),touchEnd:function(t){var e=this;if(this.data.touchStart)return this.clickLetter(t),void(this.data.touchStart=!1);f=setTimeout((function(){clearTimeout(f),e.data.touching=!1,e.setData({touching:!1})}),800)}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-city/index.js'});require("factory-package/components/select-city/index.js");