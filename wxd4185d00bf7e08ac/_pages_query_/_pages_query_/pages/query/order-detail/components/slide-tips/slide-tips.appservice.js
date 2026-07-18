$gwx27_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_18 || [];
function gz$gwx27_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isExpanded']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_18=true;
var x=['./pages/query/order-detail/components/slide-tips/slide-tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_18_1()
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
}
fEH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/components/slide-tips/slide-tips.wxml'] = [$gwx27_XC_18, './pages/query/order-detail/components/slide-tips/slide-tips.wxml'];else __wxAppCode__['pages/query/order-detail/components/slide-tips/slide-tips.wxml'] = $gwx27_XC_18( './pages/query/order-detail/components/slide-tips/slide-tips.wxml' );
	;__wxRoute = "pages/query/order-detail/components/slide-tips/slide-tips";__wxRouteBegin = true;__wxAppCurrentFile__="pages/query/order-detail/components/slide-tips/slide-tips.js";define("pages/query/order-detail/components/slide-tips/slide-tips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../../@babel/runtime/helpers/slicedToArray"),s=require("../../../../../utils/util.js"),n=require("../../../../../config/hosts.js");Component({properties:{tips:{type:Array,value:[]},velocity:{type:Number,value:60},autoNavigate:{type:Boolean,value:!0}},data:{imageCDNPath:n.imageCDNPath,originTips:[],loopTips1:[],loopTips2:[],isExpanded:!1,callWxsHookOptions:null},observers:{tips:function(t){var i=this.tipsFormator(t);this.setNextTips(i),this.setData({originTips:i},!0),this.isReady&&!this.inited&&this.nextTips.length&&this.init(),this.isReady&&this.inited&&this.nextTips.length&&this.idleRerender()}},lifetimes:{created:function(){this.initViewIndependentState()},attached:function(){this.callWxsHook(this.wxsHooks.attached)},detached:function(){this.callWxsHook(this.wxsHooks.detached)},ready:function(){this.isReady=!0,this.callWxsHook(this.wxsHooks.ready),this.nextTips.length&&this.init()}},methods:{initViewIndependentState:function(){this.inited=!1,this.isReady=!1,this.nextTips=[],this.idleCallbackInfo=null,this.wxsHookIdCount=0,this.maxWxsHookIdCount=Math.pow(10,6),this.wxsHookResolverMap=Object.create(null),this.wxsHooks={attached:"attached",detached:"detached",ready:"ready",rerender:"rerender",restart:"restart",play:"play",pause:"pause"}},init:function(){var t=this;if(!this.inited&&this.nextTips.length){this.inited=!0;var i=this.nextTips.shift(),e=this.nextTips.shift();return this.setData({loopTips1:i,loopTips2:e},(function(){t.callWxsHook("init",{size:i.length})}),!0)}},genCallWxsHookId:function(){return++this.wxsHookIdCount>this.maxWxsHookIdCount&&(this.wxsHookIdCount=1),["F",(Date.now()+this.wxsHookIdCount).toString(32).toUpperCase()].join("")},callWxsHook:function(t){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if("string"==typeof t){var n=(0,s.usePromise)(),r=e(n,2),a=r[0],o=r[1],l=this.genCallWxsHookId(),h={id:l,hook:t,params:i};return this.wxsHookResolverMap[l]=o,this.setData({callWxsHookOptions:h},!0),a}},isValidTips:function(t){if("string"==typeof t)return t.trim().length>0;if((0,s.isPlainObject)(t)){var i=t.msg;return"string"==typeof i&&i.trim().length>0}return!1},tipsFormator:function(t){return Array.isArray(t)?t.filter(this.isValidTips).map((function(t){var i="string"==typeof t?{msg:t}:t;return Object.assign({},i)})):[]},setNextTips:function(t){Array.isArray(t)&&t.length?this.nextTips=[t.map((function(t){return Object.assign({},t)})),t.map((function(t){return Object.assign({},t)}))]:this.nextTips=[]},onClickTipsItem:function(t){var e=t.currentTarget.dataset.item;if(e&&(this.triggerEvent("tap-tips",i({},e)),e.url&&this.properties.autoNavigate)){var s="/pages/common/web-view/web-view?href=".concat(encodeURIComponent(e.url));wx.navigateTo({url:s})}},play:function(){return this.callWxsHook(this.wxsHooks.play)},pause:function(){return this.callWxsHook(this.wxsHooks.pause)},restart:function(){return this.callWxsHook(this.wxsHooks.restart)},grow:function(){this.data.isExpanded||(this.pause(),this.setData({isExpanded:!0}),this.triggerEvent("grow"))},shrink:function(){var t=this;this.data.isExpanded&&(this.setData({isExpanded:!1},(function(){return t.play()})),this.triggerEvent("shrink"))},toggleExpanded:function(){this.data.isExpanded?this.shrink():this.grow(),this.triggerEvent("toggle",{expanded:this.data.isExpanded})},resolveCallWxsHook:function(t){var i=t||{},e=i.id,s=i.result,n=this.wxsHookResolverMap[e];delete this.wxsHookResolverMap[e],"function"==typeof n&&n(s)},rerender:function(i,e){var s=this,n={slider1:"loopTips1",slider2:"loopTips2"}[i];if(!n||!e){var r={slider:i,rendered:!1,size:this.data[n].length};return this.callWxsHook("rerender",r)}this.setData(t({},n,e.slice()),(function(){var t={slider:i,rendered:!0,size:s.data[n].length};s.callWxsHook("rerender",t)}),!0)},next:function(t){var i=(t||{}).slider;this.rerender(i,this.nextTips.shift())},idleRerender:function(){if(this.idleCallbackInfo){var t=this.idleCallbackInfo,i=t.slider,s=t.range,n=e(s,2),r=n[0],a=n[1],o=Date.now();o>r&&o<a&&this.next({slider:i})}},idleCallback:function(t){var i=t||{},e=i.slider,s=i.range;e&&Array.isArray(s)&&s[0]&&s[1]&&(this.idleCallbackInfo=t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/query/order-detail/components/slide-tips/slide-tips.js'});require("pages/query/order-detail/components/slide-tips/slide-tips.js");