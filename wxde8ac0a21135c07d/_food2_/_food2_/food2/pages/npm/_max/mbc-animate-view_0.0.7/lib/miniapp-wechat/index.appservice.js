$gwx54_XC_220=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_220 || [];
function gz$gwx54_XC_220_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_220_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_220_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_220_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_220_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_220_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_220=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_220=true;
var x=['./food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_220_1()
var cHZB=_n('slot')
_(r,cHZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_220";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_220();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.wxml'] = [$gwx54_XC_220, './food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.wxml'] = $gwx54_XC_220( './food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.js";define("food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/typeof"),t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),r=require("../../../../_babel/runtime_7.19.0/helpers/interopRequireDefault.js")(require("./AnimatedProps"));function n(){return(n=Object.assign?Object.assign.bind():function(e){var t,r;for(t=1;t<arguments.length;t++)for(var n in r=arguments[t])Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n]);return e}).apply(this,arguments)}function a(e){return Array.isArray(e)}var i=/scale|opa|ntw|ne[ch]|ex(?:s|g|n|p|$)|^ord|zoo|grid|orp|ows|mnc|^columns$|bs|erim|onit/i;function o(e,t){return"number"!=typeof t||i.test(e)&&"translateX"!==e?t:t+"px"}var s=/[A-Z\u00C0-\u00D6\u00D8-\u00DE]/g;function u(t){if(null===t)return"";var r="";return a(t)?t.forEach((function(e){r+=u(e)})):!function(t){return"object"===e(t)}(t)?"string"==typeof t&&(r+=t):Object.keys(t).forEach((function(e,n,i){var u,c=i.length-1===n;"transform"===e?(u="",a(t[e])&&t[e].forEach((function(e){Object.keys(e).forEach((function(t){u+=t+"("+o(t,e[t])+") "}))})),r+="transform: "+u+";"):r+=e.replace(s,(function(e){return"-"+e.toLowerCase()}))+": "+o(e,t[e])+";"+(c?"":" ")})),r}Component({data:{animateStyle:{}},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},viewId:{type:String,value:""},animateStyles:{type:Object,value:{}}},lifetimes:{attached:function(){this.attachProps()}},observers:{animateStyles:function(){this.attachProps(),this._animatedPropsCallback()}},options:{styleIsolation:"apply-shared"},methods:{isNumberProperty:function(e){return/(scale|matrix|opacity|offset)/g.test(e)},transformUnit:function(e){var t=this;return e.map((function(e){var r={};return Object.keys(e).forEach((function(n){t.isNumberProperty(n)?r[n]=e[n]:"number"==typeof e[n]?r[n]=e[n]+"px":Array.isArray(e[n])?r[n]=e[n].map((function(e){return e+"px"})):r[n]=e[n]})),r}))},bindAnimation:function(e,r,a,i){var o=this,s=i.scrollSource,u=i.rootViewSource,c=u+" >>> "+s,l=u+" >>> "+("#"+this.properties.viewId||"max-animate-view");t.createSelectorQuery().select(c).fields({scrollOffset:!0,size:!0},(function(){var e=getCurrentPages();e[e.length-1].animate(l,o.transformUnit(r),a,n({},i,{scrollSource:c}))})).exec()},attachProps:function(){var t=this._propsAnimated,a=n({},this.properties.animateStyles);!function t(r){var n=function(n){var a=r[n];a&&a.animateValueId||a&&a._interpolation&&a._config?r[n]=a._getInternalSelfValue():!a||Array.isArray(a)||"object"!==e(a)||a._getInternalSelfValue?a&&Array.isArray(a)&&"transform"===n?r[n].forEach((function(e,a){t(r[n][a])})):a&&a._getInternalSelfValue&&(r[n]=a._getInternalSelfValue()):t(r[n])};for(var a in r)n(a)}(a),this._propsAnimated=new r.default({animateStyles:a},this._animatedPropsCallback.bind(this)),t&&(t.__restoreDefaultValues(),t.__detach())},_animatedPropsCallback:function(){var e=(this._propsAnimated&&this._propsAnimated.__getValue()||{}).animateStyles,t=void 0===e?{}:e,r=Object.assign({},t,n({},t));this.setData({animateStyle:u(r)})}}});
},{isPage:false,isComponent:true,currentFile:'food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.js'});require("food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index.js");