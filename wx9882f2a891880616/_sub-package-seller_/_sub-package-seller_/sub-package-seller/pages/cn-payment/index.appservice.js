$gwx2_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_5 || [];
function gz$gwx2_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWebView']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_5=true;
var x=['./sub-package-seller/pages/cn-payment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_5_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/cn-payment/index.wxml'] = [$gwx2_XC_5, './sub-package-seller/pages/cn-payment/index.wxml'];else __wxAppCode__['sub-package-seller/pages/cn-payment/index.wxml'] = $gwx2_XC_5( './sub-package-seller/pages/cn-payment/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/cn-payment/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/cn-payment/index.js";define("sub-package-seller/pages/cn-payment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6713],{gkpG:function(e,t,n){var i=n("BDsD"),a=n("3+UJ"),r=n("m7Ni");Page({data:{showWebView:!0,payUrl:""},onLoad:function(e){return(0,i.mG)(this,void 0,void 0,(function(){var t,n,r=this;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return t=decodeURIComponent(e.src||""),[4,this.buildStrToPayUrl(t)];case 1:return n=i.sent(),a.EA.getH5LoginUrl(n).then((function(e){r.setData({payUrl:e})}),(function(){r.setData({payUrl:n})})),[2]}}))}))},onShow:function(){var e=this,t=wx.getStorageSync("payment-storage-status");wx.setStorageSync("payment-storage-status",""),"finish"===t&&(this.setData({showWebView:!1}),setTimeout((function(){e.setData({showWebView:!0})}),30))},buildStrToPayUrl:function(e){return(0,i.mG)(this,void 0,void 0,(function(){var t,n;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return e?[4,a.EA.$getWxOpenIdInfo()]:[2,""];case 1:return t=i.sent(),n=t.openId,[2,e+"&push_window=0&pay_channel=7&wx_unique_id=wp-"+n+"&wx_app_id="+r.kJ+"&wx_open_id="+n+"&wx_mini_program_pay_path=/sub-package-seller/pages/cn-pay/index&use_mini_program_route=1&pay_webview_path=/sub-package-seller/pages/cn-payment/index&wx_login_path=/pages/login/index&wx_login_return_url_key=returnUrl"]}}))}))}})}},function(e){e.O(0,[9986,2993],(function(){return"gkpG",e(e.s="gkpG")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-seller/pages/cn-payment/index.js'});require("sub-package-seller/pages/cn-payment/index.js");