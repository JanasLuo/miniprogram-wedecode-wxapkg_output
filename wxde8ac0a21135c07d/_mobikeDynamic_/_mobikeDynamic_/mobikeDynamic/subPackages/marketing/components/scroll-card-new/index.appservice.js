$gwx37_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_47 || [];
function gz$gwx37_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'swiper']],[3,'onTouchEnd']])
Z([[6],[[7],[3,'swiper']],[3,'onTouchStart']])
Z([[6],[[7],[3,'swiper']],[3,'onTouchMove']])
Z([a,[3,'scroll-pannel '],[[7],[3,'setScrollClass']],[3,' '],[[2,'?:'],[[7],[3,'setScrollPannelBottom']],[1,'scroll-bottom'],[1,'']]])
Z([3,'scroll-pannel'])
Z([[7],[3,'scrollPannelTop']])
Z([3,'scrollMove'])
Z([1,true])
Z([[7],[3,'isCanScrollY']])
Z([1,false])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'isCanScrollY']],[1,'100'],[1,'']],[3,'vh;']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_47=true;
var x=['./mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_47_1()
var fO7=_mz(z,'view',['bindtouchend',0,'bindtouchstart',1,'catchtouchmove',1,'class',2,'id',3,'style',4],[],e,s,gg)
var cP7=_mz(z,'scroll-view',['bindscroll',6,'enhanced',1,'scrollY',2,'showScrollbar',3,'style',4],[],e,s,gg)
var hQ7=_n('slot')
_rz(z,hQ7,'name',11,e,s,gg)
_(cP7,hQ7)
_(fO7,cP7)
_(r,fO7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.wxml'] = [$gwx37_XC_47, './mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.wxml'] = $gwx37_XC_47( './mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/scroll-card-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.js";define("mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,t=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp;function o(e,t){var o,l=Object.keys(e);return Object.getOwnPropertySymbols&&(o=Object.getOwnPropertySymbols(e),t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),l.push.apply(l,o)),l}function l(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var r,n,s,i=require("../../../../utils/main"),c=require("../weixin-midas/component/midas/midas.outlet.js");require("../../../../app"),s=t(),(0,i.MComponent)({properties:{bottomValue:String,adSpotsList:{type:Array,value:[]},showMidas:{type:Boolean,value:!1,observer:function(e){var t,o,l;e&&(l=(null===(t=s.globalData)||void 0===t||null===(o=t.systemInfo)||void 0===o?void 0:o.screenHeight)||675,this.setData({scrollPannelTop:"top: ".concat(.28*l,"px;"),setScrollPannelBottom:!1,propsObj:{screenHeight:this.data.screenHeight,isMMP:!1}}))}}},data:{screenHeight:(null===(r=s.globalData)||void 0===r||null===(n=r.systemInfo)||void 0===n?void 0:n.screenHeight)||675,setScrollPannelBottom:!0,scrollPannelTop:"",isCanScrollY:!1},scrollOb:null,noScrollOb:null,lifetimes:{attached:function(){var t,o,l,r=this;e.createIntersectionObserver&&(l=(null===(t=s.globalData)||void 0===t||null===(o=t.systemInfo)||void 0===o?void 0:o.screenHeight)||675,this.scrollOb=e.createIntersectionObserver(this,{observeAll:!0,thresholds:[0,.1,.2]}),this.scrollOb.relativeToViewport({bottom:.72*-l}).observe(".scroll-pannel",(function(e){var t;null==e||null===(t=e.boundingClientRect)||void 0===t||t.height,r.setData({scrollPannelTop:"top: ".concat(.28*l,"px;"),setScrollPannelBottom:!1,propsObj:{screenHeight:r.data.screenHeight,isMMP:!1}}),r.scrollOb&&r.scrollOb.disconnect()})),this.noScrollOb=e.createIntersectionObserver(this,{observeAll:!0,thresholds:[0,.1,.2]}),this.noScrollOb.relativeToViewport({top:.28*-l}).observe(".scroll-pannel",(function(e){var t;null==e||null===(t=e.boundingClientRect)||void 0===t||t.height,r.setData({setScrollPannelBottom:!0,propsObj:{screenHeight:r.data.screenHeight,isMMP:!1}}),r.noScrollOb&&r.noScrollOb.disconnect()})))},detached:function(){this.clearScrollOb()}},methods:{clearScrollOb:function(){this.scrollOb&&this.scrollOb.disconnect(),this.noScrollOb&&this.noScrollOb.disconnect()},setScrollY:function(e){this.setData({isCanScrollY:"top"===e.scrollLevel})},setScrollLevel:function(e){this.triggerEvent("setScrollLevel",function(e){var t,r;for(t=1;t<arguments.length;t++)r=null!=arguments[t]?arguments[t]:{},t%2?o(Object(r),!0).forEach((function(t){l(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):o(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}));return e}({},e))},scrollMove:(0,i.throttle)((function(){var e,t;this.selectComponent&&this.selectComponent("#midas-ad-pegasus")&&this.selectComponent("#midas-ad-pegasus").triggerScroll(),null!==(e=this.properties.adSpotsList)&&void 0!==e&&null!==(t=e.flat(1))&&void 0!==t&&t.some((function(e){return"GUANG_PING"===e.source}))&&(null==c||c.triggerScroll()),this.triggerEvent("panelScrollChange")}),50)}});
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.js'});require("mobikeDynamic/subPackages/marketing/components/scroll-card-new/index.js");