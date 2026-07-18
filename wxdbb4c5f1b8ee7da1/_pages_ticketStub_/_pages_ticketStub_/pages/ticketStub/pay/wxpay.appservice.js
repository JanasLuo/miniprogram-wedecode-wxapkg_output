$gwx49_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_2 || [];
function gz$gwx49_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_2=true;
var x=['./pages/ticketStub/pay/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_2_1()
var c3B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
c3B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = [$gwx49_XC_2, './pages/ticketStub/pay/wxpay.wxml'];else __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = $gwx49_XC_2( './pages/ticketStub/pay/wxpay.wxml' );
	;__wxRoute = "pages/ticketStub/pay/wxpay";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketStub/pay/wxpay.js";define("pages/ticketStub/pay/wxpay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},o=getApp();o.MoviePage({data:{url:""},onLoad:function(t){this.options=t,this.initApp()},initApp:function(){this.checkOptions()&&this.requestPay()},checkOptions:function(){var t=!0;return this.options.url||(wx.showToast({title:"缺少支付参数 url",icon:"none"}),t=!1),t},requestPay:function(){var n=this,i=this.options,e=i.url,s=i.orderId;o.wx2promiseify(wx.requestPayment,t({},JSON.parse(e))).then((function(){n.paySuccess(s)})).catch((function(t){/cancel$/.test(t.errMsg)&&void 0!==s?o.goto(-1):(wx.showToast({title:"支付失败:"+t.errMsg,icon:"none"}),setTimeout((function(){o.goto(-1)}),1500))}))},paySuccess:function(){var t=this.options.successRedirectUrl;t&&o.goto(t,!0)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketStub/pay/wxpay.js'});require("pages/ticketStub/pay/wxpay.js");