$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./pages/portfolioSbg/components/SelectPlate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/SelectPlate.wxml'] = [$gwx2_XC_0, './pages/portfolioSbg/components/SelectPlate.wxml'];else __wxAppCode__['pages/portfolioSbg/components/SelectPlate.wxml'] = $gwx2_XC_0( './pages/portfolioSbg/components/SelectPlate.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/SelectPlate";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/SelectPlate.js";define("pages/portfolioSbg/components/SelectPlate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/SelectPlate"],{"48e2":function(t,e,o){var p=o("c6ef");o.n(p).a},c6ef:function(t,e,o){},f49f:function(t,e,o){o.r(e);var p=o("a34a"),n=o.n(p);function a(t,e,o,p,n,a,i){try{var c=t[a](i),r=c.value}catch(t){return void o(t)}c.done?e(r):Promise.resolve(r).then(p,n)}var i={inject:["hqBridge"],props:["data","curTabIndex","skin"],data:function(){return{popup:{show:!1,ready:!1,flip:!1,num:1,height:0,optionMaxHeight:"",top:0,left:0,startY:0,canClick:!0}}},computed:{arrowImage:function(){return"https://st.gtimg.com/image/kline/arrow".concat("dark"===this.skin?"-dark":"",".png")}},methods:{onPopupMore:function(){var t,e=this;this.popup.optionMaxHeight="",this.popup.show=!0,this.popup.ready=!1,this.$nextTick((t=n.a.mark((function t(){var o,p,a,i,c,r,s,u,l,h,f,g,d,m,v,b,w;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.hqBridge.getEleInfo("#stockBasketSelectbtn",e.$parent);case 2:return o=t.sent,p=o.top,a=o.bottom,i=o.left,c=o.width,t.next=9,e.hqBridge.getEleInfo("#popup",e);case 9:r=t.sent,s=r.width,u=r.height,l=0,h=0,f=1,"mp"===e.hqBridge.ENV?(b=(null===(g=(d=wx).getWindowInfo)||void 0===g?void 0:g.call(d))||(null===(m=(v=wx).getSystemInfoSync)||void 0===m?void 0:m.call(v)),w=getApp().globalData.systemInfo,l=b.windowHeight,h=b.statusBarHeight,f=w.pixelRatio):(l=document.body.clientHeight,f=window.devicePixelRatio),p-h-38*f>l-a-40*f?(e.popup.flip=!1,e.popup.top=Math.max(p-u-3*f,5*f),e.popup.left=i+c-s,e.popup.optionMaxHeight="".concat(p-5*f,"px")):(e.popup.flip=!0,e.popup.top=a+3*f,e.popup.left=i+c-s),e.popup.ready=!0,"mp"!==e.hqBridge.ENV&&document.body.appendChild(e.$el);case 18:case"end":return t.stop()}}),t)})),function(){var e=this,o=arguments;return new Promise((function(p,n){var i=t.apply(e,o);function c(t){a(i,p,n,c,r,"next",t)}function r(t){a(i,p,n,c,r,"throw",t)}c(void 0)}))}))},popupTouchStart:function(t){"mp"!==this.hqBridge.ENV&&(this.popup.startY=t.touches[0].pageY,this.popup.canClick=!0)},popupTouchMove:function(t){if("mp"!==this.hqBridge.ENV){this.popup.canClick=!1;var e=this.$refs.popupScroll,o=this.$refs.popupScrollInner;0===e.scrollTop&&t.touches[0].pageY>this.popup.startY&&t.cancelable&&t.preventDefault(),e.offsetHeight+e.scrollTop+2*window.devicePixelRatio>=o.scrollHeight&&t.touches[0].pageY<this.popup.startY&&t.cancelable&&t.preventDefault()}},changeTab:function(t,e,o){this.popup.show=!1,this.$parent.changeTab(t,e,o),"mp"!==this.hqBridge.ENV&&document.body.removeChild(this.$el)}}},c=(o("48e2"),o("2877")),r=Object(c.a)(i,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(t){return t.stopPropagation(),void t.preventDefault()},t.e1=function(e){t.popup.show=!1},t.e2=function(t){t.stopPropagation()},t.e3=function(e){return e.stopPropagation(),t.popupTouchMove(e)},t.e4=function(e,o){var p;o=((p=arguments[arguments.length-1].currentTarget.dataset).eventParams||p["event-params"]).item,t.popup.canClick&&t.changeTab(o.id,o.name,o.type)})}),[],!1,null,"3ec7f062",null);e.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/SelectPlate-create-component",{"pages/portfolioSbg/components/SelectPlate-create-component":function(t,e,o){o("543d").createComponent(o("f49f"))}},[["pages/portfolioSbg/components/SelectPlate-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/SelectPlate.js'});require("pages/portfolioSbg/components/SelectPlate.js");