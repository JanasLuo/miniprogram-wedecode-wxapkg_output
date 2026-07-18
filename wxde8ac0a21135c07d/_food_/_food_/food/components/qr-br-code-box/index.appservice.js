$gwx53_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_7 || [];
function gz$gwx53_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_7=true;
var x=['./food/components/qr-br-code-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/qr-br-code-box/index.wxml'] = [$gwx53_XC_7, './food/components/qr-br-code-box/index.wxml'];else __wxAppCode__['food/components/qr-br-code-box/index.wxml'] = $gwx53_XC_7( './food/components/qr-br-code-box/index.wxml' );
	;__wxRoute = "food/components/qr-br-code-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/components/qr-br-code-box/index.js";define("food/components/qr-br-code-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@mtfe/mt-weapp-qrcode/index.js")),o=require("../../fw/core/index.js"),t=require("../../common/index.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});function n(e){return Math.round(r.getSystemInfoSync().windowWidth*e/750)}var i=getApp();(0,o.MsComponent)({properties:{code:{type:String,observer:"onCodeChange"},codeInfo:{type:Object,value:null,observer:"onCodeInfoChange"},needReport:{type:Boolean,value:!1}},lifetimes:{ready:function(){this.triggerEvent("qrCodeReadied")}},methods:{onCodeChange:function(e){this.onCodeInfoChange({qrCode:e})},onCodeInfoChange:function(o){var i=this,d=o.qrCode,a=void 0===d?"":d,c=o.barcode,s=void 0===c?"":c;if(a||s){this.startLoadImgTime=Date.now();var f=n(320),m=n(85);this.qrCodeUtil=new e.default("qrcode",{width:f,height:f,usingIn:this}),this.qrCodeUtil.makeCode(a||s,{},(function(){i.qrCodeLoad(),i.$_fw.metricReport("food-qr-code",1)}));var h=r.createCanvasContext("brcode",this);h.rotate(90*Math.PI/180),h.translate(0,-m),t.barcode.code128(h,s||a,f,m).then((function(){i.barCodeLoad(),i.$_fw.metricReport("food-br-code",1)})).catch((function(e){i.$_fw.metricReport("food-br-code",0),i.$_fw.errorReport("food-br-code",e)}))}},qrCodeLoad:function(){i.event.emit("qrOrBarCodeLoad","QR"),this.reportTime("QR")},barCodeLoad:function(){i.event.emit("qrOrBarCodeLoad","BAR"),this.reportTime("BAR")},qrCodeLoadError:function(){i.event.emit("qrOrBarCodeLoadError","QR")},reportTime:function(e){this.data.needReport&&this.startLoadImgTime&&this.$_fw.metricReport("FOOD_".concat(e,"CODE_LOAD_TIME"),Date.now()-this.startLoadImgTime)}}});
},{isPage:false,isComponent:true,currentFile:'food/components/qr-br-code-box/index.js'});require("food/components/qr-br-code-box/index.js");