$gwx14_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_20 || [];
function gz$gwx14_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'previewQrcode'])
Z([3,'container'])
Z([3,'背景图片'])
Z([3,'image'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageWithQrcode']])
Z([3,'imageError'])
Z([3,'qrcode'])
Z([[7],[3,'qrCodeUrl']])
Z(z[6])
Z([[7],[3,'decorationQRCodeUrl']])
Z([3,'display:none;'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_20=true;
var x=['./lancer-async/components/deep-sea-dimension/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_20_1()
var hUH=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oVH=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hUH,oVH)
var cWH=_mz(z,'image',['binderror',6,'class',1,'src',2],[],e,s,gg)
_(hUH,cWH)
_(r,hUH)
var oXH=_mz(z,'image',['binderror',9,'src',1,'style',2],[],e,s,gg)
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/deep-sea-dimension/index.wxml'] = [$gwx14_XC_20, './lancer-async/components/deep-sea-dimension/index.wxml'];else __wxAppCode__['lancer-async/components/deep-sea-dimension/index.wxml'] = $gwx14_XC_20( './lancer-async/components/deep-sea-dimension/index.wxml' );
	;__wxRoute = "lancer-async/components/deep-sea-dimension/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/deep-sea-dimension/index.js";define("lancer-async/components/deep-sea-dimension/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{corpId:String,orgId:String,dimensionType:String,groupCode:String,bgImageWithQrcode:String,bgForUpperWX8:String,lancer:Object},data:{qrCodeUrl:"https://p0.meituan.net/travelcube/6e29b25f8a58c28387fb2e4fb9c32ec067235.png"},attached:function(){var t=this;return r(e().mark((function r(){var o,n,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getQrcode();case 2:o=e.sent,n=o.qrCodeUrl,a=o.decorationQRCodeUrl,t.setData({qrCodeUrl:n,decorationQRCodeUrl:a});case 6:case"end":return e.stop()}}),r)})))()},methods:{getQrcode:function(){var o=this;return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",t.request({url:"https://web.meituan.com/api/corp/liveCodeTag",data:{corpId:o.properties.corpId,orgId:+o.properties.orgId,dimensionType:+o.properties.dimensionType,dimensionCode:o.properties.groupCode}}).then((function(e){var r=(e||{}).data||{},t=r.code,o=r.data;return 0===t&&o?o:{}})).catch((function(){return{}})));case 1:case"end":return e.stop()}}),r)})))()},previewQrcode:function(){var e=this.data,r=e.decorationQRCodeUrl,o=e.qrCodeUrl,n=r||o;n&&t.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[n]})},imageError:function(){var e=this.data.qrCodeUrl,r=getApp();r.owl&&r.owl.error&&r.owl.error.pushError({sec_category:"进群二维码图片加载失败",content:e,category:"jsError",level:"info"},!0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/deep-sea-dimension/index.js'});require("lancer-async/components/deep-sea-dimension/index.js");