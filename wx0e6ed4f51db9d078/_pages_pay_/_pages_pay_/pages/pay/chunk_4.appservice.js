$gwx37_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_4 || [];
function gz$gwx37_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_4=true;
var x=['./pages/pay/refund/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/refund/index.wxml'] = [$gwx37_XC_4, './pages/pay/refund/index.wxml'];else __wxAppCode__['pages/pay/refund/index.wxml'] = $gwx37_XC_4( './pages/pay/refund/index.wxml' );
	;__wxRoute = "pages/pay/refund/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay/refund/index.js";define("pages/pay/refund/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../cwx/cwx.js"),t=require("../common/util"),n=e(require("../../../cwx/ext/global.js"));(0,a.CPage)({pageId:"10650132994",checkPerformance:!0,data:{hasMore:!1,refundInfos:[],netLoaded:!1},onLoad:function(e){(0,t.sendUbt)({type:"chain",chainName:"refund-init",a:"getRefundData",dd:"退款页初始化",extend:e});try{var n=e.data||e;if(n.rdata){(0,t.sendUbt)({type:"chain",chainName:"refund-jump-rdata",a:"jumpWebview",dd:"退款页走 rdata",extend:n.rdata}),n=n.rdata,n=a.cwx.util.base64Decode(n);var r=JSON.parse(n),i={billNO:r.billNo,merchantID:r.merchantID,merchantid:r.merchantID,billNOList:r.billNoList,orderID:r.orderId,businesstype:r.businessType};Array.isArray(r.billNo)&&(i.billNO="",i.billNOList=r.billNo),n.length>0?this.jumpWebview(encodeURIComponent(JSON.stringify(i))):this.goBack({msg:"refundData.length == 0",refundData:n,options:e})}else if(n.subRefundNos){var d=e.data||e;(0,t.sendUbt)({type:"chain",chainName:"refund-jump-subRefundNos",a:"jumpWebview",dd:"退款页走 subRefundNos",extend:{refund:d}});var o=encodeURIComponent(JSON.stringify(d));this.jumpWebview(o)}else this.goBack({desc:"no rdata",options:e})}catch(a){this.goBack({error:a,options:e})}},goBack:function(e){wx.j("tfB"),(0,t.sendUbt)({type:"warning",warningCode:"refund-error",a:"refund err",dd:"退款页错误",extend:e}),wx.showToast({title:"参数错误，请重试！"}),setTimeout((function(){wx.j("ENy"),wx.navigateBack()}),2e3)},jumpWebview:function(e){wx.j("35h");var r="fat"===n.default.env?"https://secure.fat5069.qa.nt.ctripcorp.com/webapp/payment6/refund?cusparams="+e:"https://secure.ctrip.com/webapp/payment6/refund?cusparams="+e;(0,t.sendUbt)({type:"chain",chainName:"refund-jump",a:"jumpWebview",dd:"退款页跳转url",extend:{refundUrl:r}}),a.cwx.component.cwebview({data:{url:encodeURIComponent(r),needLogin:!0,isNavigate:!1,pageTitle:{title:"退款详情"}}})}});
},{isPage:true,isComponent:true,currentFile:'pages/pay/refund/index.js'});require("pages/pay/refund/index.js");