$gwx2_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_4 || [];
function gz$gwx2_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_4=true;
var x=['./sub-package-seller/pages/cn-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/cn-pay/index.wxml'] = [$gwx2_XC_4, './sub-package-seller/pages/cn-pay/index.wxml'];else __wxAppCode__['sub-package-seller/pages/cn-pay/index.wxml'] = $gwx2_XC_4( './sub-package-seller/pages/cn-pay/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/cn-pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/cn-pay/index.js";define("sub-package-seller/pages/cn-pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4154],{"B+Gb":function(a,t,e){var n=e("BDsD"),r=e("3+UJ");Page({data:{payStr:"",markPayingParam:""},onLoad:function(a){this.setData({payStr:a.payStr||"",markPayingParam:a.markPayingParam||""}),this.handlePay()},handlePay:function(){return(0,n.mG)(this,void 0,void 0,(function(){var a,t,e,i,s,o,u;return(0,n.Jh)(this,(function(n){switch(n.label){case 0:a=this.data,t=a.payStr,e=a.markPayingParam,i=function(a){(0,r.CF)(a||"支付失败"),setTimeout((function(){wx.navigateBack()}),2e3)};try{s=JSON.parse(decodeURIComponent(t))}catch(a){return(0,r.CF)("payStr解析失败"),[2]}"number"==typeof s.timeStamp&&(s.timeStamp=String(s.timeStamp)),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,wx.requestPayment(s)];case 2:if(o=n.sent().errMsg){if("ok"===o.split(":")[1])return(0,r.CF)("支付成功"),wx.setStorageSync("payment-storage-status","finish"),setTimeout((function(){wx.navigateBack()}),2e3),e&&(u=JSON.parse(decodeURIComponent(e)),(0,r.Up)({api:"mtop.cainiao.payment.wx.payresult.mark",data:u})),[2];i("支付失败")}return[3,4];case 3:return"requestPayment:fail cancel"===n.sent().errMsg?(wx.navigateBack(),[2]):(i("支付失败"),[3,4]);case 4:return[2]}}))}))}})}},function(a){a.O(0,[9986,2993],(function(){return"B+Gb",a(a.s="B+Gb")})),a.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-seller/pages/cn-pay/index.js'});require("sub-package-seller/pages/cn-pay/index.js");