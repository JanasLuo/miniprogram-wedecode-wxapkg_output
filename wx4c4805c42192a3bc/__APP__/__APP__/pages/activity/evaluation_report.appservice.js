$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./pages/activity/evaluation_report.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_v()
_(r,e2)
var b3=_oz(z,1,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],2,14)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/evaluation_report.wxml'] = [$gwx_XC_3, './pages/activity/evaluation_report.wxml'];else __wxAppCode__['pages/activity/evaluation_report.wxml'] = $gwx_XC_3( './pages/activity/evaluation_report.wxml' );
	;__wxRoute = "pages/activity/evaluation_report";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/evaluation_report.js";define("pages/activity/evaluation_report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([["pages/activity/evaluation_report"],{"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/activity/evaluation_report.tsx":
/*!***************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/activity/evaluation_report.tsx ***!
  \***************************************************************************************************************************************************************************************************************/function(e,t,a){var r=a(/*! @antmjs/vantui/es/skeleton */"./node_modules/@antmjs/vantui/es/skeleton/index.js"),o=a(/*! @components/GlobalProvider */"./src/components/GlobalProvider/index.tsx"),n=a(/*! @services */"./src/services/index.ts"),s=a(/*! @tarojs/components */"./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js"),i=a(/*! taro-hooks */"webpack/container/remote/taro-hooks"),l=a(/*! @utils */"./src/utils/index.ts"),c=a(/*! react */"webpack/container/remote/react"),u=a(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime");t.default=function(){var e=(0,i.useRequest)(n.activityService.getEvaluationList),t=e.data,a=e.loading;(0,c.useEffect)((function(){setTimeout((function(){n.baseService.reportTracking("activity_evaluation_report")}),2e3)}),[]);var p=function(){return(0,u.jsx)(u.Fragment,{children:t&&t.items.length>=0&&t.items.map((function(e){return(0,u.jsxs)(s.View,{className:"w-750px h-1000px relative mb-3px",onClick:function(){return t=e.id,n.baseService.reportEventTracking("detail",t,"new_product"),void(0,l.processLinkClick)({type:"self",url:"/pages/activity/evaluation_report_detail?id=".concat(t)});var t},children:[(0,u.jsx)(s.Image,{className:"w-full h-full",src:e.cover}),(0,u.jsx)(s.View,{className:"w-179px h-73px absolute left-59px bottom-58px tracking-6px pl-4px flex items-center justify-center text-white border border-solid border-3px rounded-8px",style:{color:"".concat(e.name_color),borderColor:"".concat(e.name_color)},children:e.button_text})]})}))})};return(0,u.jsx)(o.default,{className:"fixed top-0 left-0 right-0 bottom-0 overflow-hidden",children:(0,u.jsx)(s.ScrollView,{className:"w-full h-full relative",scrollX:!1,scrollY:!0,children:a?(0,u.jsx)(r.default,{className:"w-screen h-1130px",title:!0,row:3,loading:!0,animate:!0}):(0,u.jsx)(p,{})})})}},"./src/pages/activity/evaluation_report.tsx":
/*!**************************************************!*\
  !*** ./src/pages/activity/evaluation_report.tsx ***!
  \**************************************************/function(e,t,a){var r=a(/*! @tarojs/runtime */"webpack/container/remote/@tarojs/runtime"),o=a(/*! ../../../node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!../../../node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./evaluation_report.tsx */"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/activity/evaluation_report.tsx");o.default.enableShareAppMessage=!0;Page((0,r.createPageConfig)(o.default,"pages/activity/evaluation_report",{root:{cn:[]}},{usingComponents:{},navigationBarTitleText:"新品体验官",enableShareAppMessage:!0}||{})),o.default}},function(e){e.O(0,["taro","vendors","common"],(function(){return t="./src/pages/activity/evaluation_report.tsx",e(e.s=t);var t}));e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/activity/evaluation_report.js'});require("pages/activity/evaluation_report.js");