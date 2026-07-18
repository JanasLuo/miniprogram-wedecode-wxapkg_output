$gwx_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_9 || [];
function gz$gwx_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_9=true;
var x=['./pages/cart/pack_jd/components/number-picker/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart/pack_jd/components/number-picker/index.wxml'] = [$gwx_XC_9, './pages/cart/pack_jd/components/number-picker/index.wxml'];else __wxAppCode__['pages/cart/pack_jd/components/number-picker/index.wxml'] = $gwx_XC_9( './pages/cart/pack_jd/components/number-picker/index.wxml' );
	;__wxRoute = "pages/cart/pack_jd/components/number-picker/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart/pack_jd/components/number-picker/index.js";define("pages/cart/pack_jd/components/number-picker/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},a=require("../../../../../bases/component"),e=require("../../common/zw-report"),i=require("../../common/zw-constant");new a.JDComponent({properties:{num:{type:Number,value:1},min:{type:Number,value:1},max:{type:Number,value:1},editable:{type:Boolean,value:!1},changeNumButton:{type:Boolean,value:!1},sku:{type:String,value:""},promoLimitMsg:{type:String,value:"",observer:"toastStepPrice"},nonModifyNum:{type:String,value:""},maxLimitMsg:{type:String,value:""},minLimitMsg:{type:String,value:""}},data:{operationSku:""},methods:{toastStepPrice:function(t){this.data.operationSku==this.data.sku&&t&&(this.toast.show({page:this.page,icon:"none",content:t}),this.setData({operationSku:""}))},doAction:function(t){var a=this._getDataSet(t).action;"sub"==a&&1*this.data.num<=1*this.data.min?this.data.minLimitMsg&&this.toast.show({page:this.page,icon:"none",content:this.data.minLimitMsg}):"add"==a&&1*this.data.num>=1*this.data.max?this.data.maxLimitMsg&&this.toast.show({page:this.page,icon:"none",content:this.data.maxLimitMsg}):(this.trigger({action:a}),this.setData({operationSku:this.data.sku}),e.REPORT.click({eid:i.CART_ADDGOODS,eparam:{touchtype:"add"==a?2:0,compiletype:this.data.editable?1:0}}))},showInputMask:function(t){this.trigger({action:"showInputMask"}),e.REPORT.click({eid:i.CART_ADDGOODS,eparam:{touchtype:1,compiletype:this.data.editable?1:0}})},updateNum:function(t){this.setData({operationSku:this.data.sku});var a=this._getDataSet(t).value;this.trigger({action:"updateNum",opts:{value:a}})},trigger:function(t){this.triggerEvent("action",t)},_getDataSet:function(a){return t({},a.currentTarget.dataset,a.target.dataset,a.detail)}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart/pack_jd/components/number-picker/index.js'});require("pages/cart/pack_jd/components/number-picker/index.js");