$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./pages/pay/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var c6C=e_[x[0]].i
_ai(c6C,x[1],e_,x[0],1,1)
var h7C=_v()
_(r,h7C)
var o8C=_oz(z,1,e,s,gg)
var c9C=_gd(x[0],o8C,e_,d_)
if(c9C){
var o0C=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
h7C.wxXCkey=3
c9C(o0C,o0C,h7C,gg)
gg.f=cur_globalf
}
else _w(o8C,x[0],2,14)
c6C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay/index.wxml'] = [$gwx_XC_16, './pages/pay/index.wxml'];else __wxAppCode__['pages/pay/index.wxml'] = $gwx_XC_16( './pages/pay/index.wxml' );
	;__wxRoute = "pages/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay/index.js";define("pages/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([[8971],{2038:function(e,n,a){var t=a(6073),o=a(4595),i=a(758),c=a.n(i),r=a(118),l=a(513),s=a.n(l),u=a(6540),p=a(9863),d=a(4848),f="https://m.damai.cn/shows/orders.html",g={callbackUrl:"",cancelUrl:"",doWXPay:function(e){var n=this;c().requestPayment({timeStamp:e.timeStamp+"",nonceStr:e.nonceStr,package:e.package,signType:"MD5",paySign:e.paySign,success:function(e){"requestPayment:ok"===e.errMsg?n.paySuccess():n.payFail(e)},fail:function(e){n.payFail(e)}})},paySuccess:function(){c().showToast({title:"支付成功",icon:"none"});var e=this.callbackUrl||f;s().navTo(e,{},{needLogin:!0,navigateType:"redirectTo"})},payFail:function(e){c().showToast({title:"支付失败",icon:"none"});var n=this.callbackUrl,a=this.cancelUrl,t=a;if("requestPayment:fail cancel"===e.errMsg){if(!a)return s().navBack({delta:1});t=t||n||f}else t=n||f;s().navTo(t,{},{needLogin:!0,navigateType:"redirectTo"})}},v=function(){var e=(0,i.useRouter)(),n=(null==e?void 0:e.params)||{},a=n.params,t=n.callbackUrl;return(0,u.useEffect)((function(){var n;t&&(t=decodeURIComponent(t),g.callbackUrl=t);var o=null==e||null===(n=e.params)||void 0===n?void 0:n.cancelUrl;o&&(o=decodeURIComponent(o),g.cancelUrl=o);try{g.doWXPay(JSON.parse(decodeURIComponent(decodeURIComponent(a))))}catch(e){c().showToast({title:"支付失败",icon:"none"}),c().navigateBack()}}),[]),(0,i.useDidShow)((function(){p.Ay.sendPV({},(0,o.A)({_pageRoute:"pages/pay/index"},null==e?void 0:e.params))})),(0,d.jsx)(r.Ss,{})};Page((0,t.createPageConfig)(v,"pages/pay/index",{root:{cn:[]}},{navigationBarTitleText:"支付"}||{}))},8273:function(e){e.exports=require("../../global_data")},2626:function(e){e.exports=require("../../lib/login/login")},513:function(e){e.exports=require("../../lib/router/index")},2208:function(e){e.exports=require("../../alita_node/@ali/aplus_universal/aplus_universal.js")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=2038,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/pay/index.js'});require("pages/pay/index.js");