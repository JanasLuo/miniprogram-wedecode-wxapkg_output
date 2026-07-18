$gwx48_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_54 || [];
function gz$gwx48_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeBaodanTip'])
Z([3,'bargain-marquee-close'])
Z([3,'https://p0.meituan.net/travelcube/860456a1d56a254cb6a2f4936f29dfba649.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_54=true;
var x=['./waimai-bargain-sub1/components/marquee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_54_1()
var oNQ=_mz(z,'image',['bind:tap',0,'class',1,'src',1],[],e,s,gg)
_(r,oNQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/components/marquee/index.wxml'] = [$gwx48_XC_54, './waimai-bargain-sub1/components/marquee/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/components/marquee/index.wxml'] = $gwx48_XC_54( './waimai-bargain-sub1/components/marquee/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/components/marquee/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/components/marquee/index.js";define("waimai-bargain-sub1/components/marquee/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../npm/promise-polyfill/promise.js");Component({options:{multipleSlots:!0},externalClasses:["customer-bargain-marquee-container-class","customer-bargain-marquee-scroller-class","customer-bargain-marquee-scroller-bg-class","customer-bargain-marquee-close-area-class"],properties:{text:{type:String,value:"",observer:function(){this.init()}},interval:{type:Number,value:20},renderDelay:{type:Number,value:0},marqueeDistance:{type:Number,value:null}},methods:{closeBaodanTip:function(){this.triggerEvent("closeBaodanTip")},init:function(){var r=this,a=this.properties,n=a.interval,s=a.marqueeDistance;this.setData({animationReady:!1});var i=setTimeout(t(e().mark((function a(){var o;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,r.getTextWidth("#bargain-marquee-scroller");case 2:if(o=a.sent){a.next=5;break}return a.abrupt("return",(clearTimeout(i),i=null,void r.init()));case 5:r.setData({hasGetFullWidth:!0,textWidth:o},t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getTextWidth("#bargain-marquee-scroller-bg");case 2:a=e.sent,o<a?r.setData({showReady:!0}):("number"==typeof s&&(a=s),r.setData({showReady:!0,animationReady:!0,runStyle:"--fromTransform:translateX(".concat(a,"px);--toTransform:translateX(-").concat(o,"px);--interval:").concat(n,"s;")}));case 4:case"end":return e.stop()}}),t)}))));case 6:case"end":return a.stop()}}),a)}))),200)},getTextWidth:function(a){var n=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new r((function(e){n.createSelectorQuery().select(a).boundingClientRect((function(t){if(!t)return 0;e(t.width)})).exec()})));case 1:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/components/marquee/index.js'});require("waimai-bargain-sub1/components/marquee/index.js");