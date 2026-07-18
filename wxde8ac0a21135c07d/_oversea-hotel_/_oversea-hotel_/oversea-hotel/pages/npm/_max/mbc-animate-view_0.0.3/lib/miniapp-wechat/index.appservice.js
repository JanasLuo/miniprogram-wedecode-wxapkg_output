$gwx52_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_93 || [];
function gz$gwx52_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'animate']],[3,'touchmove']])
Z([a,[3,'max-animate-view '],[[7],[3,'className']]])
Z([[2,'||'],[[7],[3,'viewId']],[1,'max-animate-view']])
Z([a,[[7],[3,'styleSheet']],[3,' '],[[7],[3,'animateStyle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_93=true;
var x=['./oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_93_1()
var f3S=_mz(z,'view',['catchtouchmove',0,'class',1,'id',1,'style',2],[],e,s,gg)
var c4S=_n('slot')
_(f3S,c4S)
_(r,f3S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.wxml'] = [$gwx52_XC_93, './oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.wxml'] = $gwx52_XC_93( './oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.js";define("oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("oversea-hotel",{privacyMode:!0}),t=require("../../../../_babel/runtime_7.18.3/helpers/interopRequireDefault.js"),r=t(require("../../../../_babel/runtime_7.18.3/helpers/typeof.js")),n=t(require("./AnimatedProps"));function a(){return(a=Object.assign?Object.assign.bind():function(e){var t,r;for(t=1;t<arguments.length;t++)for(var n in r=arguments[t])Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n]);return e}).apply(this,arguments)}function i(e){return Array.isArray(e)}var o=/scale|opa|ntw|ne[ch]|ex(?:s|g|n|p|$)|^ord|zoo|grid|orp|ows|mnc|^columns$|bs|erim|onit/i;function s(e,t){return"number"!=typeof t||o.test(e)&&"translateX"!==e?t:t+"px"}var u=/[A-Z\u00C0-\u00D6\u00D8-\u00DE]/g;function c(e){if(null===e)return"";var t="";return i(e)?e.forEach((function(e){t+=c(e)})):function(e){return"object"===(0,r.default)(e)}(e)?Object.keys(e).forEach((function(r,n,a){var o,c=a.length-1===n;"transform"===r?(o="",i(e[r])&&e[r].forEach((function(e){Object.keys(e).forEach((function(t){o+=t+"("+s(t,e[t])+") "}))})),t+="transform: "+o+";"):t+=r.replace(u,(function(e){return"-"+e.toLowerCase()}))+": "+s(r,e[r])+";"+(c?"":" ")})):"string"==typeof e&&(t+=e),t}Component({data:{animateStyle:{}},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},viewId:{type:String,value:""},animateStyles:{type:Object,value:{}}},lifetimes:{attached:function(){this.attachProps()},ready:function(){},detached:function(){}},observers:{animateStyles:function(){this.attachProps(),this._animatedPropsCallback()}},options:{styleIsolation:"apply-shared"},methods:{isNumberProperty:function(e){return/(scale|matrix|opacity|offset)/g.test(e)},transformUnit:function(e){var t=this;return e.map((function(e){var r={};return Object.keys(e).map((function(n){t.isNumberProperty(n)?r[n]=e[n]:"number"==typeof e[n]?r[n]=e[n]+"px":Array.isArray(e[n])?r[n]=e[n].map((function(e){return e+"px"})):r[n]=e[n]})),r}))},bindAnimation:function(t,r,n,i){var o=this,s=i.scrollSource,u=i.rootViewSource,c=u+" >>> "+s,l=u+" >>> "+("#"+this.properties.viewId||"max-animate-view");e.createSelectorQuery().select(c).fields({scrollOffset:!0,size:!0},(function(){var e=getCurrentPages();e[e.length-1].animate(l,o.transformUnit(r),n,a({},i,{scrollSource:c}))})).exec()},attachProps:function(){var e=this._propsAnimated,t=a({},this.properties.animateStyles);!function e(t){var n=function(n){var a=t[n];a&&a.animateValueId||a&&a._interpolation&&a._config?t[n]=a._getInternalSelfValue():!a||Array.isArray(a)||"object"!==(0,r.default)(a)||a._getInternalSelfValue?a&&Array.isArray(a)&&"transform"===n?t[n].map((function(r,a){e(t[n][a])})):a&&a._getInternalSelfValue&&(t[n]=a._getInternalSelfValue()):e(t[n])};for(var a in t)n(a)}(t),this._propsAnimated=new n.default({animateStyles:t},this._animatedPropsCallback.bind(this)),e&&(e.__restoreDefaultValues(),e.__detach())},_animatedPropsCallback:function(){var e=(this._propsAnimated&&this._propsAnimated.__getValue()||{}).animateStyles,t=void 0===e?{}:e,r=Object.assign({},t,a({},t));this.setData({animateStyle:c(r)})}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.js'});require("oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index.js");