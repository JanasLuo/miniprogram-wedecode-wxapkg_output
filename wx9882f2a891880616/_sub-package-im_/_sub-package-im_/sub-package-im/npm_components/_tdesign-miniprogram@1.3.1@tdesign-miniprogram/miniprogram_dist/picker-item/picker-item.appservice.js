$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.wxml'] = [$gwx1_XC_7, './sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.wxml'];else __wxAppCode__['sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.wxml'] = $gwx1_XC_7( './sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.wxml' );
	;__wxRoute = "sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.js";define("sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),i=require("../../../../../@babel/runtime/helpers/possibleConstructorReturn"),n=require("../../../../../@babel/runtime/helpers/isNativeReflectConstruct"),r=require("../../../../../@babel/runtime/helpers/getPrototypeOf"),a=require("../../../../../@babel/runtime/helpers/inherits"),s=require("../../../../../@babel/runtime/helpers/typeof");function l(e,t,a){return t=r(t),i(e,n()?Reflect.construct(t,a||[],r(e).constructor):t.apply(e,a))}require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6310],{d3Tg:function(i,n,r){var o=r("U1H1"),u=r("xEus"),c=r("0rrT"),d=u.Z.prefix,h="".concat(d,"-picker-item"),f=wx.getSystemInfoSync().windowWidth,v=function(e,t,i){return Math.min(Math.max(e,t),i)},p=function(i){function n(){var t;return e(this,n),(t=l(this,n,arguments)).relations={"../picker/picker":{type:"parent",linked:function(e){if("keys"in e.data){var t=e.data.keys;this.setData({labelAlias:(null==t?void 0:t.label)||"label",valueAlias:(null==t?void 0:t.value)||"value"})}}}},t.externalClasses=["".concat(d,"-class")],t.properties=c.Z,t.observers={options:function(){this.update()}},t.data={prefix:d,classPrefix:h,offset:0,duration:0,value:"",curIndex:0,columnIndex:0,labelAlias:"label",valueAlias:"value"},t.methods={onTouchStart:function(e){this.StartY=e.touches[0].clientY,this.StartOffset=this.data.offset,this.setData({duration:0})},onTouchMove:function(e){var t=this.StartY,i=this.StartOffset,n=this.itemHeight,r=e.touches[0].clientY-t,a=this.calculateViewDeltaY(r);this.setData({offset:v(i+a,-this.getCount()*n,0),duration:240})},onTouchEnd:function(){var e=this,t=this.data,i=t.offset,n=t.labelAlias,r=t.valueAlias,a=t.columnIndex,s=this.properties.options;if(i!==this.StartOffset){var l=v(Math.round(-i/this.itemHeight),0,this.getCount()-1);this.setData({curIndex:l,offset:-l*this.itemHeight}),l!==this._selectedIndex&&wx.nextTick((function(){var t,i,o;e._selectedIndex=l,e._selectedValue=null===(t=s[l])||void 0===t?void 0:t[r],e._selectedLabel=null===(i=s[l])||void 0===i?void 0:i[n],null===(o=e.$parent)||void 0===o||o.triggerColumnChange({index:l,column:a})}))}},update:function(){var e,t,i=this.data,n=i.options,r=i.value,a=i.labelAlias,s=i.valueAlias,l=n.findIndex((function(e){return e[s]===r})),o=l>0?l:0;this.setData({offset:-o*this.itemHeight,curIndex:o}),this._selectedIndex=o,this._selectedValue=null===(e=n[o])||void 0===e?void 0:e[s],this._selectedLabel=null===(t=n[o])||void 0===t?void 0:t[a]},resetOrigin:function(){this.update()},getCount:function(){var e,t;return null===(t=null===(e=this.data)||void 0===e?void 0:e.options)||void 0===t?void 0:t.length}},t}return a(n,i),t(n,[{key:"calculateViewDeltaY",value:function(e){return Math.abs(e)>80?1.2*e:e}},{key:"created",value:function(){this.StartY=0,this.StartOffset=0,this.itemHeight=(80,Math.floor(80*f/750))}}])}(o.qy);p=function(e,t,i,n){var r,a=arguments.length,l=a<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==("undefined"==typeof Reflect?"undefined":s(Reflect))&&"function"==typeof Reflect.decorate)l=Reflect.decorate(e,t,i,n);else for(var o=e.length-1;o>=0;o--)(r=e[o])&&(l=(a<3?r(l):a>3?r(t,i,l):r(t,i))||l);return a>3&&l&&Object.defineProperty(t,i,l),l}([(0,o.Ib)()],p)}},function(e){e.O(0,[9986,6071],(function(){return"d3Tg",e(e.s="d3Tg")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.js'});require("sub-package-im/npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/picker-item/picker-item.js");