$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.wxml'] = [$gwx_XC_32, './npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.wxml'];else __wxAppCode__['npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.wxml'] = $gwx_XC_32( './npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.wxml' );
	;__wxRoute = "npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon";__wxRouteBegin = true;__wxAppCurrentFile__="npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.js";define("npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/createClass"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/possibleConstructorReturn"),n=require("../../../../@babel/runtime/helpers/isNativeReflectConstruct"),i=require("../../../../@babel/runtime/helpers/getPrototypeOf"),s=require("../../../../@babel/runtime/helpers/inherits"),o=require("../../../../@babel/runtime/helpers/typeof");function c(e,t,s){return t=i(t),r(e,n()?Reflect.construct(t,s||[],i(e).constructor):t.apply(e,s))}(wx.mor_modules=wx.mor_modules||[]).push([[3289],{"O+UA":function(r,n,i){var l=i("U1H1"),u=i("xEus"),a=i("J1io"),f=i("+nxw"),p=u.Z.prefix,b="".concat(p,"-icon"),h=function(r){function n(){var e;return t(this,n),(e=c(this,n,arguments)).externalClasses=["".concat(p,"-class")],e.properties=a.Z,e.data={componentPrefix:p,classPrefix:b,isImage:!1,iconStyle:void 0},e.observers={"name, color, size, style":function(){this.setIconStyle()}},e.methods={onTap:function(e){this.triggerEvent("click",e.detail)},setIconStyle:function(){var e=this.properties,t=e.name,r=e.color,n=e.size,i=-1!==t.indexOf("/"),s=(0,f.Nn)(n),o=i?{width:s,height:s}:{},c=r?{color:r}:{},l=n?{"font-size":s}:{};this.setData({isImage:i,iconStyle:"".concat((0,f.W2)(Object.assign(Object.assign(Object.assign({},c),l),o)))})}},e}return s(n,r),e(n)}(l.qy);h=function(e,t,r,n){var i,s=arguments.length,c=s<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==("undefined"==typeof Reflect?"undefined":o(Reflect))&&"function"==typeof Reflect.decorate)c=Reflect.decorate(e,t,r,n);else for(var l=e.length-1;l>=0;l--)(i=e[l])&&(c=(s<3?i(c):s>3?i(t,r,c):i(t,r))||c);return s>3&&c&&Object.defineProperty(t,r,c),c}([(0,l.Ib)()],h)}},function(e){e.O(0,[9986],(function(){return"O+UA",e(e.s="O+UA")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.js'});require("npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/icon/icon.js");