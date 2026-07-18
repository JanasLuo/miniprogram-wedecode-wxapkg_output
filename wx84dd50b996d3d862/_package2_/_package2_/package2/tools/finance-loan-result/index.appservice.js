$gwx6_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_50 || [];
function gz$gwx6_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'分期特惠'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_50=true;
var x=['./package2/tools/finance-loan-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_50_1()
var oFQ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oFQ)
var cGQ=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(r,cGQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/finance-loan-result/index.wxml'] = [$gwx6_XC_50, './package2/tools/finance-loan-result/index.wxml'];else __wxAppCode__['package2/tools/finance-loan-result/index.wxml'] = $gwx6_XC_50( './package2/tools/finance-loan-result/index.wxml' );
	;__wxRoute = "package2/tools/finance-loan-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/finance-loan-result/index.js";define("package2/tools/finance-loan-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../../requests/request.js")),r=n(require("../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1},onLoad:function(e){getApp().ah_stat().Event.stat("evt","pv","auto_mini_finance_loan_result_pv",e),this.getBaseData(e)},backClick:function(){wx.navigateBack()},getBaseData:function(n){var u=this;return t(e().mark((function t(){var o,s,i,c,l,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.default.getFinanceLoanData({data:{isGoldClue:1,cityId:n.cityid,specId:n.specid}});case 3:if(0!==(o=e.sent).returncode){e.next=9;break}s=o.result,i=s.carKeywords,c=s.downpayAmount,l=s.monthPay,d=s.month,u.setData({carKeywords:i,downpayAmountStr:r.default.outputdollars(c),monthPayStr:r.default.outputdollars(l),month:d,networkAwait:!1}),e.next=10;break;case 9:throw o;case 10:e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),u.setData({networkAwait:!1,networkFailed:!0});case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package2/tools/finance-loan-result/index.js'});require("package2/tools/finance-loan-result/index.js");