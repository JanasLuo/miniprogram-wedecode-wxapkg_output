$gwx30_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_44 || [];
function gz$gwx30_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showValidate']])
Z([3,'emptyEvent'])
Z([3,'waybill-third-validate'])
Z([[7],[3,'showCloseValidate']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_44=true;
var x=['./pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_44_1()
var lWJ=_v()
_(r,lWJ)
if(_oz(z,0,e,s,gg)){lWJ.wxVkey=1
var aXJ=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,3,e,s,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
_(lWJ,aXJ)
}
lWJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.wxml'] = [$gwx30_XC_44, './pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.wxml'] = $gwx30_XC_44( './pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.js";define("pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/toConsumableArray");Component({properties:{showValidate:{type:Boolean,value:!1},focus:{type:Boolean,value:!1},codeValidating:{type:Boolean,value:!1},showCloseValidate:{type:Boolean,value:!0},resetValidate:{type:Boolean,value:!1}},data:{code:new Array(4).fill(""),activeIndex:0,inputCode:""},observers:{resetValidate:function(t){t&&this.initValidData()}},methods:{emptyEvent:function(){},closeCodeBox:function(){this.data.showCloseValidate&&this.setData({showValidate:!1})},inputFocus:function(){this.setData({focus:!this.data.focus})},codeInput:function(e){if(!this.data.codeValidating){var a=e.detail.value,i=new Array(4).fill("");i.splice.apply(i,[0,a.length].concat(t(a)));var o=4===a.length;this.setData({code:i,activeIndex:a.length}),o&&(this.setData({codeValidating:!0}),this.triggerEvent("codeInputDone",{codeStr:a}))}},codeInputblur:function(){this.data.focus&&this.setData({focus:!this.data.focus})},initValidData:function(){this.setData({activeIndex:0,inputCode:"",code:new Array(4).fill(""),codeValidating:!1,focus:!0},!0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.js'});require("pages/async-packages/common-comps/components/waybill-third-validate/waybill-third-validate.js");