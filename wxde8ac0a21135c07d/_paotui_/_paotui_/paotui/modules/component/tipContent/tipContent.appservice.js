$gwx102_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_30 || [];
function gz$gwx102_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectedTipType'])
Z([[7],[3,'defaultSelect']])
Z([[7],[3,'tipTags']])
Z([3,'debounce'])
Z([a,[3,'tipBtn '],[[2,'?:'],[[7],[3,'tipBtnActive']],[1,'tipBtnActive'],[1,'']]])
Z([3,'clickTipBtn-1000'])
Z([[7],[3,'tipBtnActive']])
Z(z[6])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_30=true;
var x=['./paotui/modules/component/tipContent/tipContent.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_30_1()
var f5J=_mz(z,'tag-list',['bind:selected',0,'defaultSelect',1,'tagList',1],[],e,s,gg)
_(r,f5J)
var c6J=_mz(z,'view',['bind:tap',3,'class',1,'data-tap-method',2],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,6,e,s,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(c6J,o8J)
if(_oz(z,7,e,s,gg)){o8J.wxVkey=1
}
h7J.wxXCkey=1
o8J.wxXCkey=1
_(r,c6J)
var o4J=_v()
_(r,o4J)
if(_oz(z,8,e,s,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/tipContent/tipContent.wxml'] = [$gwx102_XC_30, './paotui/modules/component/tipContent/tipContent.wxml'];else __wxAppCode__['paotui/modules/component/tipContent/tipContent.wxml'] = $gwx102_XC_30( './paotui/modules/component/tipContent/tipContent.wxml' );
	;__wxRoute = "paotui/modules/component/tipContent/tipContent";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/tipContent/tipContent.js";define("paotui/modules/component/tipContent/tipContent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../_virtual/_rollupPluginBabelHelpers.js");require("../../../constants.js"),(0,t(require("../../customComponent.js")).default)({properties:{tipTags:{type:Object,value:[]},tipFee:{type:Number,value:0},tipfeeMax:{type:Number,value:0},defaultSelect:{type:Object,value:{}},feeType:{type:String,value:"tip-fee"},state:{type:Number,value:-1,observer:function(t){var e=this;if(0===t&&this.data.tipTags){var a={tipValue:this.data.tipFee,tipText:"",tipBtnActive:!1,tipInputFocus:!1,defaultSelect:{}};if("tip-fee"===this.data.feeType){var i=this.data.tipTags&&this.data.tipTags.reduce((function(t,a){return a.id===e.data.tipFee?a:t}),null);i?a.defaultSelect=i:(a.tipBtnActive=!0,a.tipText=this.data.tipFee)}this.setData(a)}else 1===t?this.triggerSetValue():-1===t&&this.setData({tipText:"",defaultSelect:{}})}}},data:{defaultSelect:{},tipBtnActive:!1,tipText:"",tipInputFocus:!1,tipValue:"",tipWarning:!1},methods:{selectedTipType:function(t){this.setData({tipBtnActive:!1,tipValue:t.detail.id,tipText:"",defaultSelect:Object.assign({},t.detail)}),this.triggerEvent("overflow",{data:{valid:!0,value:this.data.tipValue,max:this.data.tipfeeMax}})},clickTipBtn:function(){this.setData((0,e.objectSpread2)({defaultSelect:{},tipBtnActive:!0,tipValue:this.data.tipText||""},{tipInputFocus:!0})),this.triggerEvent("overflow",{data:{valid:this.data.tipValue<=this.data.tipfeeMax,value:this.data.tipValue,max:this.data.tipfeeMax}})},tipInputChange:function(t){this.setData({tipText:t.detail.value,tipValue:Number(t.detail.value)}),this.triggerEvent("overflow",{data:{valid:this.data.tipValue<=this.data.tipfeeMax,value:this.data.tipValue,max:this.data.tipfeeMax}})},tipInputFocus:function(){this.setData({tipInputFocus:!0})},tipInputBlur:function(){this.setData({tipInputFocus:!1})},triggerConfirm:function(){this.data.tipBtnActive&&!this.data.tipValue||this.data.tipValue>this.data.tipfeeMax||this.triggerEvent("click-confirm")},triggerSetValue:function(){var t=this.data.tipfeeMax;0!==this.data.tipValue.length&&+this.data.tipValue<=t&&this.triggerEvent("confirm",{value:this.data.tipValue,flag:!0,defaultTip:this.data.newDefaultSelect})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/tipContent/tipContent.js'});require("paotui/modules/component/tipContent/tipContent.js");