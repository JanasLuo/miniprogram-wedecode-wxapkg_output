$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'show-model-action'])
Z([[7],[3,'showCancel']])
Z([[7],[3,'showOcr']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./modules/car/components/show-ocr-modal/show-ocr-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
var h9O=_v()
_(r,h9O)
if(_oz(z,0,e,s,gg)){h9O.wxVkey=1
var o0O=_n('view')
_rz(z,o0O,'class',1,e,s,gg)
var cAP=_v()
_(o0O,cAP)
if(_oz(z,2,e,s,gg)){cAP.wxVkey=1
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,3,e,s,gg)){oBP.wxVkey=1
}
cAP.wxXCkey=1
oBP.wxXCkey=1
_(h9O,o0O)
}
h9O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/show-ocr-modal/show-ocr-modal.wxml'] = [$gwx_XC_41, './modules/car/components/show-ocr-modal/show-ocr-modal.wxml'];else __wxAppCode__['modules/car/components/show-ocr-modal/show-ocr-modal.wxml'] = $gwx_XC_41( './modules/car/components/show-ocr-modal/show-ocr-modal.wxml' );
	;__wxRoute = "modules/car/components/show-ocr-modal/show-ocr-modal";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/show-ocr-modal/show-ocr-modal.js";define("modules/car/components/show-ocr-modal/show-ocr-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=null,c=null,o={show:!0,title:"",content:"",showCancel:!0,cancelText:"取消",cancelColor:"#000",confirmText:"确定",confirmColor:"#576B95",showOcr:!1};Component({data:{},methods:{showModal:function(n){var a=t(t({},o),n),s=function(){};e=n.success||s,c=n.cancel||s,a.cancelText.length>4||a.confirmText.length>4||this.setData(a)},showCancel:function(){this.setData({show:!1})},showModalCancel:function(){this.showCancel(),c()},showModalSuccess:function(){this.showCancel(),e()},onOcrSuccess:function(t){var e=t.detail;this.showCancel(),this.triggerEvent("onOcrSuccess",e)},onOcrFail:function(){this.showCancel()},goOcrPage:function(){this.showCancel(),this.triggerEvent("goOcrPage","")}},tmsAutoReport:!0,tmsReportEvents:[{name:"showModalCancel",type:"catch:tap"},{name:"showCancel",type:"catch:tap"},{name:"goOcrPage",type:"catch:tap"},{name:"showModalSuccess",type:"catch:tap"}],tmsComponentName:"show-ocr-modal"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/show-ocr-modal/show-ocr-modal.js'});require("modules/car/components/show-ocr-modal/show-ocr-modal.js");