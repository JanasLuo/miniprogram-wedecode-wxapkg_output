$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./pages/tbnb/pages/common/message/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tbnb/pages/common/message/index.wxml'] = [$gwx43_XC_2, './pages/tbnb/pages/common/message/index.wxml'];else __wxAppCode__['pages/tbnb/pages/common/message/index.wxml'] = $gwx43_XC_2( './pages/tbnb/pages/common/message/index.wxml' );
	;__wxRoute = "pages/tbnb/pages/common/message/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/tbnb/pages/common/message/index.js";define("pages/tbnb/pages/common/message/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/typeof"),a=require("../../../business/tjbase/index"),i=e(require("../../../utils/requestSubscribeMsgUtils")),r=e(require("../../../utils/index")),s=i.default.requestSubscribeMessage;(0,a.TPage)({data:{bottomHeight:0,pageSite:""},onLoad:function(e){console.log("option参数：",e),this.setData({pageSite:(null==e?void 0:e.pageSite)||""});var t=wx.getSystemInfoSync();this.setData({bottomHeight:t.screenHeight-t.safeArea.bottom})},onShow:function(){},subscribeMessageHandle:function(){if(wx.j("r6e"),this.data.pageSite){var e=this.data.pageSite;s({pageSite:e}).then((function(e){wx.j("iCu");var a={};e&&"object"===t(e)&&(delete e.errMsg,a=e),r.default.dataTrack({traceKey:"C_SUBSCRIBE_CLICK",traceData:{info:JSON.stringify(a)},pageName:"messagesub"});var i=Object.keys(a),s=!1;i.forEach((function(e){wx.j("VPL"),"accept"===a[e]&&(s=!0)})),s&&wx.navigateBack({delta:1})})).catch((function(e){wx.j("aFF"),r.default.dataTrack({traceKey:"C_SUBSCRIBE_CLICK",traceData:{info:""+JSON.stringify({err:(null==e?void 0:e.errorMsg)||"订阅异常"})},pageName:"messagesub"}),wx.showToast({title:"未完成订阅"+(null==e?void 0:e.errorMsg),icon:"none"}),console.info("subscribeMessageHandle err",e)}))}}});
},{isPage:true,isComponent:true,currentFile:'pages/tbnb/pages/common/message/index.js'});require("pages/tbnb/pages/common/message/index.js");