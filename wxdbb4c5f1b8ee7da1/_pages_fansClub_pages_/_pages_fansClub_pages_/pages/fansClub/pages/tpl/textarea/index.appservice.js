$gwx29_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_14 || [];
function gz$gwx29_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-class container'])
Z([[7],[3,'label']])
Z([[7],[3,'tip']])
Z([[7],[3,'hasInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_14=true;
var x=['./pages/fansClub/pages/tpl/textarea/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_14_1()
var t5D=_n('view')
_rz(z,t5D,'class',0,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var o8D=_v()
_(e6D,o8D)
if(_oz(z,2,e,s,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,3,e,s,gg)){b7D.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
_(r,t5D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/textarea/index.wxml'] = [$gwx29_XC_14, './pages/fansClub/pages/tpl/textarea/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/textarea/index.wxml'] = $gwx29_XC_14( './pages/fansClub/pages/tpl/textarea/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/textarea/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/textarea/index.js";define("pages/fansClub/pages/tpl/textarea/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){var t=(e.detail||{}).value,n=void 0===t?"":t;this.triggerEvent("input",n),this.setData({value:n,valueLength:a.calStrLen(n)})}var t=require("../../../../../scripts/utils"),a=require("../../scripts/utils"),n=getApp();Component({behaviors:["wx://form-field"],externalClasses:["container-class","textarea-class","label-class","surface-class","tip-class"],properties:{autoHeight:{type:Boolean,value:!1},adjustPosition:{type:Boolean,value:!0},cursor:{type:Number},cursorSpacing:{type:Number,value:80},disabled:{type:Boolean,value:!1},focus:{type:Boolean,value:!1},label:{type:String,value:""},maxlength:{type:Number,value:140},placeholder:{type:String,value:""},placeholderStyle:{type:String,value:""},radius:{type:String,value:"0"},required:{type:Boolean,value:!1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},tip:{type:String,value:""},hasInfo:{type:Boolean,value:!0}},data:{valueLength:0},created:function(){this.inputHandler=t.debounce(e,500)},attached:function(){var e=this;n.on("changeTextareaInfo",(function(t){e.setData({valueLength:a.calStrLen(t)})}))},detached:function(){n.off("changeTextareaInfo")},methods:{onInput:function(e){this.inputHandler(e)},onFocus:function(){this.triggerEvent("focus")},onBlur:function(){this.triggerEvent("blur")},onConfirm:function(){this.triggerEvent("confirm",this.data.value)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/textarea/index.js'});require("pages/fansClub/pages/tpl/textarea/index.js");