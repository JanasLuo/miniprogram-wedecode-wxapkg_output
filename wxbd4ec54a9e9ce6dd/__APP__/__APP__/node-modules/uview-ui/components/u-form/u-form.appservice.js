$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./node-modules/uview-ui/components/u-form/u-form.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
var fYI=_n('slot')
_(r,fYI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/uview-ui/components/u-form/u-form.wxml'] = [$gwx_XC_39, './node-modules/uview-ui/components/u-form/u-form.wxml'];else __wxAppCode__['node-modules/uview-ui/components/u-form/u-form.wxml'] = $gwx_XC_39( './node-modules/uview-ui/components/u-form/u-form.wxml' );
	;__wxRoute = "node-modules/uview-ui/components/u-form/u-form";__wxRouteBegin = true;__wxAppCurrentFile__="node-modules/uview-ui/components/u-form/u-form.js";define("node-modules/uview-ui/components/u-form/u-form.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["node-modules/uview-ui/components/u-form/u-form"],{"6f41":function(e,n,t){t.r(n);var o=t("cfb6"),u=t.n(o);for(var f in o)["default"].indexOf(f)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(f);n.default=u.a},"935c":function(e,n,t){},aa8f:function(e,n,t){t.r(n);var o=t("f731"),u=t("6f41");for(var f in u)["default"].indexOf(f)<0&&function(e){t.d(n,e,(function(){return u[e]}))}(f);t("fb51");var r=t("f0c5"),i=Object(r.a)(u.default,o.b,o.c,!1,null,"31eedb88",null,!1,o.a,void 0);n.default=i.exports},cfb6:function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,n.default={name:"u-form",props:{model:{type:Object,default:function(){return{}}},errorType:{type:Array,default:function(){return["message","toast"]}},borderBottom:{type:Boolean,default:!0},labelPosition:{type:String,default:"left"},labelWidth:{type:[String,Number],default:90},labelAlign:{type:String,default:"left"},labelStyle:{type:Object,default:function(){return{}}}},provide:function(){return{uForm:this}},data:function(){return{rules:{}}},created:function(){this.fields=[]},methods:{setRules:function(e){this.rules=e},resetFields:function(){this.fields.map((function(e){e.resetField()}))},validate:function(e){var n=this;return new Promise((function(t){var o=!0,u=0,f=[];n.fields.map((function(r){r.validation("",(function(r){r&&(o=!1,f.push(r)),++u===n.fields.length&&(t(o),-1===n.errorType.indexOf("none")&&n.errorType.indexOf("toast")>=0&&f.length&&n.$u.toast(f[0]),"function"==typeof e&&e(o))}))}))}))}}}},f731:function(e,n,t){t.d(n,"b",(function(){return o})),t.d(n,"c",(function(){return u})),t.d(n,"a",(function(){}));var o=function(){this.$createElement,this._self._c},u=[]},fb51:function(e,n,t){var o=t("935c");t.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["node-modules/uview-ui/components/u-form/u-form-create-component",{"node-modules/uview-ui/components/u-form/u-form-create-component":function(e,n,t){t("543d").createComponent(t("aa8f"))}},[["node-modules/uview-ui/components/u-form/u-form-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'node-modules/uview-ui/components/u-form/u-form.js'});require("node-modules/uview-ui/components/u-form/u-form.js");