$gwx102_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_39 || [];
function gz$gwx102_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'section content-section'])
Z([[6],[[7],[3,'contentSection']],[3,'exceed']])
Z([[6],[[6],[[7],[3,'previewData']],[3,'purchaseCategory']],[3,'safetyTips']])
Z([3,'https://p1.meituan.net/paotui/ku6m4r02rms.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_39=true;
var x=['./paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_39_1()
var lEN=_n('view')
_rz(z,lEN,'class',0,e,s,gg)
var aFN=_v()
_(lEN,aFN)
if(_oz(z,1,e,s,gg)){aFN.wxVkey=1
}
var eHN=_n('category-label')
_(lEN,eHN)
var tGN=_v()
_(lEN,tGN)
if(_oz(z,2,e,s,gg)){tGN.wxVkey=1
var bIN=_n('image')
_rz(z,bIN,'src',3,e,s,gg)
_(tGN,bIN)
}
aFN.wxXCkey=1
tGN.wxXCkey=1
tGN.wxXCkey=3
_(r,lEN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'] = [$gwx102_XC_39, './paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'] = $gwx102_XC_39( './paotui/order/pages/orderBuy/components/goodDiscription/index.wxml' );
	;__wxRoute = "paotui/order/pages/orderBuy/components/goodDiscription/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderBuy/components/goodDiscription/index.js";define("paotui/order/pages/orderBuy/components/goodDiscription/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../modules/api/lx.js")),n=require("../../store/index.js"),i=require("../../../../../constants.js");(0,e(require("../../../../../modules/customComponent.js")).default)({attached:function(){(0,n.useStore)(this,["contentSection","previewData"])},methods:{handleDescriptionInput:function(e){var o=(0,n.getState)((function(e){return e.contentSection})),c=!!e.detail.value&&e.detail.value.length>o.maxLength;(0,n.dispatch)({"contentSection.exceed":c,hasEdited:!0,"contentSection.description":e.detail.value});var u=(0,n.getState)((function(e){return e.noOptionsDescription}));!(0,n.getState)((function(e){return e.buyInfoIsReported}))&&u&&e.detail.value&&((0,n.dispatch)({buyInfoIsReported:!0}),t.default.view("b_banma_etxomx5o_mv",{businessType:i.BUSINESS_TYPE_BUY}))},handleDescriptionBlur:function(){(0,n.dispatch)({"contentSection.focus":!1})},handleDescriptionFocus:function(){var e=(0,n.getState)((function(e){return e.contentSection}));t.default.click("b_9u076spc",{click_hasvalue:e.description?1:0}),(0,n.dispatch)({"contentSection.focus":!0})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/order/pages/orderBuy/components/goodDiscription/index.js'});require("paotui/order/pages/orderBuy/components/goodDiscription/index.js");