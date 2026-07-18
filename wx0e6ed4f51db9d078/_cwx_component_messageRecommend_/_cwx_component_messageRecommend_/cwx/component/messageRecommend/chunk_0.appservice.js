$gwx4_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
function gz$gwx4_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_0=true;
var x=['./cwx/component/messageRecommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_0_1()
var oB=_n('perinfo-protect-float')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cwx/component/messageRecommend/index.wxml'] = [$gwx4_XC_0, './cwx/component/messageRecommend/index.wxml'];else __wxAppCode__['cwx/component/messageRecommend/index.wxml'] = $gwx4_XC_0( './cwx/component/messageRecommend/index.wxml' );
	;__wxRoute = "cwx/component/messageRecommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="cwx/component/messageRecommend/index.js";define("cwx/component/messageRecommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../cwx.js"),n=require("../../../agreementConfig.js");(0,e.CPage)({pageId:"10650069326",data:{personalRecommendSwitch:!0,localRecommendSwitch:!0,marketSwitch:!0,switchColor:"#0086F6",showMask:!0,agreementText:n.agreementConfig.msgPrivacyPolicy.text},gotoAgreement:function(){e.cwx.navigateTo({url:(0,n.getAgreementPath)("msgPrivacyPolicy")})},switchChange:function(n){var o=this,a=n.target.dataset.type,i=t({},this.data),c={};c[a]=!i[a],e.cwx.showLoading({title:"提交设置中...",mask:!0}),this.setData({showMask:!0}),e.cwx.setPRSetting(c,(function(n){n||(e.cwx.showModal({title:"设置失败",content:"网络不佳，请稍后重试~"}),c[a]=i[a]),o.setData(t(t({},c),{},{showMask:!1}),(function(){e.cwx.hideLoading({})}))}))},onLoad:function(t){e.cwx.showLoading({title:"页面加载中...",mask:!0})},onShow:function(){},onReady:function(){var n=this;e.cwx.getPRSetting().then((function(o){n.setData(t(t({},o),{},{showMask:!1}),(function(){e.cwx.hideLoading({})}))})).catch((function(t){console.log("cwx.getPRSetting catch, err:",t)}))},onHide:function(){},onUnload:function(){}});
},{isPage:true,isComponent:true,currentFile:'cwx/component/messageRecommend/index.js'});require("cwx/component/messageRecommend/index.js");