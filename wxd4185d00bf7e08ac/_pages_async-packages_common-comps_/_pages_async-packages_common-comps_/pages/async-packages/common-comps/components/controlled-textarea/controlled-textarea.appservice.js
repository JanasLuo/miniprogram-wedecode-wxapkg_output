$gwx30_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_14 || [];
function gz$gwx30_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_14=true;
var x=['./pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.wxml'] = [$gwx30_XC_14, './pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.wxml'] = $gwx30_XC_14( './pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.js";define("pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0},externalClasses:["class"],properties:{value:{type:String,value:""},placeholder:{type:String,value:""},placeholderStyle:{type:String,value:""},placeholderClass:{type:String,value:"textarea-placeholder"},disabled:{type:Boolean,value:!1},maxlength:{type:Number,value:140},autoFocus:{type:Boolean,value:!1},focus:{type:Boolean,value:!1},autoHeight:{type:Boolean,value:!1},cursorSpacing:{type:Number,value:0},cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:{type:Boolean,value:!1},disableDefaultPadding:{type:Boolean,value:!1},confirmType:{type:String,value:"return"},confirmHold:{type:Boolean,value:!1},adjustKeyboardTo:{type:String,value:"cursor"},fixed:{type:Boolean,value:!1},showConfirmBar:{type:Boolean,value:!0},style:{type:String,value:""}},data:{bindValue:""},observers:{value:function(){this.setBindValue(this.getInputValue())}},lifetimes:{attached:function(){this.inputting=!1,this.setBindValue(this.getInputValue())}},methods:{getInputValue:function(){var e=this.properties.value;return null==e?"":"string"==typeof e?e:"".concat(e)},setBindValue:function(e){var t=this.data.bindValue;t!==e&&(t&&this.inputting?this.data.bindValue=e:this.setData({bindValue:e}))},emit:function(e){this.triggerEvent(e.type,e.detail)},onFocus:function(e){this.emit(e)},onBlur:function(e){this.inputting=!1,this.setBindValue(this.getInputValue()),this.emit(e)},onInput:function(e){return this.inputting=!0,this.emit(e),this.inputting=!1,this.getInputValue()},onLineChange:function(e){this.emit(e)},onConfirm:function(e){this.emit(e)},onKeyboardHeightChange:function(e){this.emit(e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.js'});require("pages/async-packages/common-comps/components/controlled-textarea/controlled-textarea.js");