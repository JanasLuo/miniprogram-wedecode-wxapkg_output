$gwx90_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx90_XC_1 || [];
function gz$gwx90_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx90_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx90_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx90_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx90_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx90_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx90_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx90_XC_1=true;
var x=['./adp/pages/adcps/scan-middle-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx90_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx90_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx90_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['adp/pages/adcps/scan-middle-page/index.wxml'] = [$gwx90_XC_1, './adp/pages/adcps/scan-middle-page/index.wxml'];else __wxAppCode__['adp/pages/adcps/scan-middle-page/index.wxml'] = $gwx90_XC_1( './adp/pages/adcps/scan-middle-page/index.wxml' );
	;__wxRoute = "adp/pages/adcps/scan-middle-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="adp/pages/adcps/scan-middle-page/index.js";define("adp/pages/adcps/scan-middle-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),n=require("../api"),a=require("../constant"),u=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("adp",{privacyMode:!1}),c=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,i=0,s=function(){var t=r(e().mark((function r(t){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(i>3)){e.next=2;break}return e.abrupt("return",null);case 2:return i++,e.prev=3,e.next=6,(0,n.getLinks)({sharePageType:t.sharePageType,channelActivityId:t.channelActivityId,utmSource:t.utmSource,utmMedium:t.utmMedium,promotionId:t.promotionId,dealGroupId:t.dealGroupId,platformId:2,launchUuId:t.launchUuId,needAppUrl:!1,needWxAppUrl:!0,wxSchemeUrl:!1,userInfo:{clientType:7}});case 6:return a=e.sent,e.abrupt("return",a);case 10:return e.prev=10,e.t0=e.catch(3),e.abrupt("return",s(t));case 13:case"end":return e.stop()}}),r,null,[[3,10]])})));return function(e){return t.apply(this,arguments)}}();c({data:{params:{}},onLoad:function(e){if(this.options=e,e.q){var r=e.q&&-1===e.q.indexOf("https://")?decodeURIComponent(e.q):e.q,n=(0,t.urlParse)(r);this.url=r,this.urlObj=n.query,this.urlObj.shareType=this.urlObj.sharePageType,this.toPage()}},toPage:function(){var t=this;return r(e().mark((function r(){var n,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.urlObj,u=n.sharePageType,n.shareSource!==a.SHARE_SOURCE.FLB){e.next=3;break}return e.abrupt("return",t.handleJumpPage());case 3:if(u!==a.SHARE_TYPE.DEAL){e.next=7;break}return e.abrupt("return",t.handleJumpPage());case 7:if(u!==a.SHARE_TYPE.ACTIVITY){e.next=9;break}return e.abrupt("return",t.toH5(t.url));case 9:case"end":return e.stop()}}),r)})))()},toH5:function(e){var r="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(e),"&f_ci=0&f_pos=0");u.redirectTo({url:r})},handleFail:function(e){var r=this;if(e&&300===e.code)return u.showModal({title:"提示",content:"活动已下线，跳转到美团小程序首页",showCancel:!1,success:function(){u.switchTab({url:"/index/pages/mt/mt"})}}),null;u.showModal({title:"提示",content:"页面加载失败，请点击确定重试！",cancelText:"返回首页",confirmText:"重试",success:function(e){e.confirm?r.handleJumpPage():e.cancel&&u.switchTab({url:"/index/pages/mt/mt"})}})},fetchLinks:function(){var t=this;return r(e().mark((function r(){var u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.urlObj.shareSource!==a.SHARE_SOURCE.FLB){e.next=9;break}return e.next=4,(0,n.getFLBLinks)(t.urlObj);case 4:if(!(u=e.sent)){e.next=7;break}return e.abrupt("return",u);case 7:e.next=14;break;case 9:return e.next=11,s(t.urlObj);case 11:if(200!==(u=e.sent).code||!u.data||!u.data.wxAppUrl){e.next=14;break}return e.abrupt("return",u.data.wxAppUrl);case 14:t.handleFail(u);case 15:case"end":return e.stop()}}),r)})))()},handleJumpPage:function(){var t=this;return r(e().mark((function r(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=0,e.next=3,t.fetchLinks();case 3:(n=e.sent)&&u.redirectTo({url:n});case 5:case"end":return e.stop()}}),r)})))()}});
},{isPage:true,isComponent:true,currentFile:'adp/pages/adcps/scan-middle-page/index.js'});require("adp/pages/adcps/scan-middle-page/index.js");