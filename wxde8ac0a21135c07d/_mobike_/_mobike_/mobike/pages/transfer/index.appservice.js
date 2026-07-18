$gwx36_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_62 || [];
function gz$gwx36_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_62=true;
var x=['./mobike/pages/transfer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_62_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/pages/transfer/index.wxml'] = [$gwx36_XC_62, './mobike/pages/transfer/index.wxml'];else __wxAppCode__['mobike/pages/transfer/index.wxml'] = $gwx36_XC_62( './mobike/pages/transfer/index.wxml' );
	;__wxRoute = "mobike/pages/transfer/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/pages/transfer/index.js";define("mobike/pages/transfer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,n=require("../../consts/const"),t=require("../../utils/main"),i=require("../../services/main");require("../../app"),(0,t.MPage)({name:"transfer",data:{qrCode:""},onLoad:function(t){var o=this;setTimeout((function(){e.showLoading({title:"加载中"})}),50),(0,i.getQrcodeTransferConfig)().then((function(e){o.sceneControl(t.scene,e)})).catch((function(e){o.sceneControl(t.scene,n.TRANSFER_CONFIG)}))},sceneControl:function(e,n){var i,o,r;if(e)if(n[o=(i=(e=decodeURIComponent(e)).split(":")||[]).shift()]&&n[o].url)r=n[o].url,(0,t.gotoH5)(r,{mpTransferScene:i.join(":")},{isRedirect:!0});else switch(o){case"sp3":(0,t.gotoH5)("/mtbike/active_spockshare/zh/index.html",{sendUserIdmd5:"".concat(i[0])||"",sendShareImgId:"".concat(i[1])||""},{isRedirect:!0});break;case"web":(0,t.gotoH5)(i[0],{countryid:0,belongid:0,country:0,currencyid:0,cityCode:this.$global("citycode")},{isRedirect:!0});break;default:(0,t.redirectTo)("index")}},onUnload:function(){e.hideLoading()}},Page);
},{isPage:true,isComponent:true,currentFile:'mobike/pages/transfer/index.js'});require("mobike/pages/transfer/index.js");