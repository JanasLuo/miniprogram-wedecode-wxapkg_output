$gwx69_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_14 || [];
function gz$gwx69_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'container im-more-box'])
Z([3,'icon'])
Z([3,'IMAGE'])
Z([3,'https://p0.meituan.net/travelcube/3da3424aed1d2ed31dfe448f010582fc4740.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_14=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_14_1()
var f3E=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var c4E=_mz(z,'image',['class',2,'data-type',1,'src',2],[],e,s,gg)
_(f3E,c4E)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.wxml'] = [$gwx69_XC_14, './waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.wxml'] = $gwx69_XC_14( './waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.js";define("waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),n=i.Component,r=i.wx;require("../../../../runtime.js"),require("../../../../utils/loginService.js"),require("../../../utils/venus.js"),require("../../../utils/picture.js"),function(){var i={id:125,ids:[125]};i.modules={1704:function(){},1249:function(){},7943:function(i,t,o){var a=o(8737);n({properties:{},data:{},methods:{handleTap:function(i){var n=this;"IMAGE"===i.target.dataset.type&&(0,a.K)(["album"]).then((function(i){var t=e(i,2),o=t[0],a=t[1];if(console.log("[IM uploadfile]:",o,a),o){if(-1!==o.errMsg.indexOf("cancel"))return;r.showToast({icon:"none",title:"图片发送失败，请稍后再试～"})}else a.forEach((function(e){var i,r;n.triggerEvent("sendMsg",{type:null===(i=global)||void 0===i||null===(r=i.IM_DX_Constant)||void 0===r?void 0:r.IMessageType.MSG_TYPE_IMAGE,body:{imgType:"image/png",original:e,normal:e,thumbnail:e,uploadImageType:2}})})),console.log("[upload 此处应该发送图片消息]: ~~~~",a)}))}}})},1186:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(i);var o=function(e){return t(t.s=e)};t.X(0,[160,433,75],(function(){return o(7943),o(1704),o(1186),o(1249)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.js'});require("waimai-mt-sub-4/packages/im/pages/components/messageEnterBox/moreBox/index.js");