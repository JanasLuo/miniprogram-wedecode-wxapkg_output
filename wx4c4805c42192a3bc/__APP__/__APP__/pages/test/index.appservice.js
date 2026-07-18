$gwx_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_29 || [];
function gz$gwx_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_29=true;
var x=['./pages/test/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_29_1()
var bCF=e_[x[0]].i
_ai(bCF,x[1],e_,x[0],1,1)
var oDF=_v()
_(r,oDF)
var xEF=_oz(z,1,e,s,gg)
var oFF=_gd(x[0],xEF,e_,d_)
if(oFF){
var fGF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oDF.wxXCkey=3
oFF(fGF,fGF,oDF,gg)
gg.f=cur_globalf
}
else _w(xEF,x[0],2,14)
bCF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/test/index.wxml'] = [$gwx_XC_29, './pages/test/index.wxml'];else __wxAppCode__['pages/test/index.wxml'] = $gwx_XC_29( './pages/test/index.wxml' );
	;__wxRoute = "pages/test/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/test/index.js";define("pages/test/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([["pages/test/index"],{"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/test/index.tsx":
/*!***********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/test/index.tsx ***!
  \***********************************************************************************************************************************************************************************************/function(e,t,n){var s=n(/*! @antmjs/vantui/es/notify */"./node_modules/@antmjs/vantui/es/notify/index.js"),o=n(/*! @components/GlobalProvider */"./src/components/GlobalProvider/index.tsx"),a=n(/*! @components/OexButton */"./src/components/OexButton/index.tsx"),r=n(/*! @constants/page */"./src/constants/page.ts"),i=n(/*! @tarojs/components */"./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js"),c=n(/*! @tarojs/taro */"webpack/container/remote/@tarojs/taro"),u=n(/*! @utils */"./src/utils/index.ts"),l=n(/*! react */"webpack/container/remote/react"),d=n(/*! taro-hooks */"webpack/container/remote/taro-hooks"),m=n(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime");t.default=function(){var e=(0,d.useEnv)();return(0,c.useLoad)((function(){console.log("Page loaded.")})),(0,l.useEffect)((function(){setTimeout((function(){return s.default.show("notifying...")}),600)}),[]),(0,m.jsxs)(o.default,{className:"m-6",children:[(0,m.jsxs)(i.View,{children:["current env: ",e]}),(0,m.jsx)(i.View,{className:"grid place-items-center",children:(0,m.jsx)(i.Text,{className:"text-lg text-red-400 font-medium",children:"Hello, GRIZZLY WXMP Skeleton"})}),(0,m.jsx)(a.default,{type:"primary",block:!0,onClick:function(){return(0,u.navigateTo)(r.PAGE_INDEX_WITH_LOGIN,!0)},children:"Login Check"})]})}},"./src/components/OexButton/index.tsx":
/*!********************************************!*\
  !*** ./src/components/OexButton/index.tsx ***!
  \********************************************/function(e,t,n){var s=n(/*! ./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */"./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/objectSpread2.js"),o=n(/*! @antmjs/vantui/es/button */"./node_modules/@antmjs/vantui/es/button/index.js"),a=n(/*! ./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */"./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js"),r=(n(/*! react */"webpack/container/remote/react"),n(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime")),i=["oex_style"];t.default=function(e){e.oex_style;var t=(0,a.default)(e,i);return(0,r.jsx)(o.default,(0,s.default)({},t))}},"./src/pages/test/index.tsx":
/*!**********************************!*\
  !*** ./src/pages/test/index.tsx ***!
  \**********************************/function(e,t,n){var s=n(/*! @tarojs/runtime */"webpack/container/remote/@tarojs/runtime"),o=n(/*! ../../../node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!../../../node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./index.tsx */"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/test/index.tsx");Page((0,s.createPageConfig)(o.default,"pages/test/index",{root:{cn:[]}},{navigationBarTitleText:"首页"}||{})),o.default}},function(e){e.O(0,["taro","vendors","common"],(function(){return t="./src/pages/test/index.tsx",e(e.s=t);var t}));e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/test/index.js'});require("pages/test/index.js");