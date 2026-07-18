$gwx24_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_24 || [];
function gz$gwx24_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onOverlayClick'])
Z([[7],[3,'show']])
Z([3,'noop'])
Z([a,[3,'order-insurance-dialog '],[[2,'&&'],[[7],[3,'show']],[1,'order-insurance-dialog-show']]])
Z([3,'onCloseClick'])
Z([3,'order-insurance-dialog-close'])
Z([3,'#0A0F16'])
Z([3,'close'])
Z([3,'36'])
Z([3,'onInsuranceInfoPress'])
Z([3,'order-insurance-dialog-content'])
Z([3,'icon-tips'])
Z([3,'#0F1214'])
Z([3,'info-circle'])
Z([3,'32'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_24=true;
var x=['./pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_24_1()
var bUI=_mz(z,'overlay',['bindoverlayClick',0,'show',1],[],e,s,gg)
_(r,bUI)
var oVI=_mz(z,'view',['catch:touchmove',2,'class',1],[],e,s,gg)
var xWI=_mz(z,'svg',['bind:tap',4,'class',1,'color',2,'icon',3,'size',4],[],e,s,gg)
_(oVI,xWI)
var oXI=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var fYI=_mz(z,'svg',['class',11,'color',1,'icon',2,'size',3],[],e,s,gg)
_(oXI,fYI)
_(oVI,oXI)
_(r,oVI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.wxml'] = [$gwx24_XC_24, './pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.wxml'] = $gwx24_XC_24( './pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.wxml' );
	;__wxRoute = "pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.js";define("pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../../../config/hosts.js");Component({properties:{show:{type:Boolean,value:!1},inputPlaceHolder:{type:String,value:""},inputValue:{type:Number,value:null},insurancePrice:{type:Number,value:0}},data:{imageCDNPath:n.imageCDNPath},methods:{noop:function(){},validInput:function(n){return n.replace(/[^\d]/g,"")},onInsuranceInput:function(n){var e=n.detail.value,t=Number(this.validInput(e));this.triggerEvent("insuranceInputChange",t)},onInsuranceInfoPress:function(){this.triggerEvent("insuranceInfoTap")},onOverlayClick:function(){this.triggerEvent("overlayTap")},onCloseClick:function(){this.triggerEvent("overlayTap")},onNoInsuranceClick:function(){this.triggerEvent("cancelTap")},onInsuranceConfirm:function(){this.triggerEvent("confirmTap")}}});
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.js'});require("pages/order/sending/order-home/fragment/order-insurance-dialog/order-insurance-dialog.js");