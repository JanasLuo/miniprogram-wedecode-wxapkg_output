$gwx_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_34 || [];
function gz$gwx_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_34=true;
var x=['./node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_34_1()
var oRH=_n('slot')
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.wxml'] = [$gwx_XC_34, './node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.wxml'];else __wxAppCode__['node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.wxml'] = $gwx_XC_34( './node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.wxml' );
	;__wxRoute = "node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group";__wxRouteBegin = true;__wxAppCurrentFile__="node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.js";define("node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group"],{"072d":function(e,n,t){},3270:function(e,n,t){var o=t("072d");t.n(o).a},beac:function(e,n,t){t.d(n,"b",(function(){return o})),t.d(n,"c",(function(){return u})),t.d(n,"a",(function(){}));var o=function(){this.$createElement,this._self._c},u=[]},cfde:function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=function(e){return e&&e.__esModule?e:{default:e}}(t("4fff"));n.default={name:"u-checkbox-group",mixins:[o.default],props:{max:{type:[Number,String],default:999},disabled:{type:Boolean,default:!1},name:{type:[Boolean,String],default:""},labelDisabled:{type:Boolean,default:!1},shape:{type:String,default:"square"},activeColor:{type:String,default:"#2979ff"},size:{type:[String,Number],default:34},width:{type:String,default:"auto"},wrap:{type:Boolean,default:!1},iconSize:{type:[String,Number],default:20}},data:function(){return{}},created:function(){this.children=[]},methods:{emitEvent:function(){var e=this,n=[];this.children.map((function(e){e.value&&n.push(e.name)})),this.$emit("change",n),setTimeout((function(){e.dispatch("u-form-item","on-form-change",n)}),60)}}}},e620:function(e,n,t){t.r(n);var o=t("beac"),u=t("e8d78");for(var c in u)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return u[e]}))}(c);t("3270");var a=t("f0c5"),i=Object(a.a)(u.default,o.b,o.c,!1,null,"4089976b",null,!1,o.a,void 0);n.default=i.exports},e8d78:function(e,n,t){t.r(n);var o=t("cfde"),u=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(c);n.default=u.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group-create-component",{"node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group-create-component":function(e,n,t){t("543d").createComponent(t("e620"))}},[["node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.js'});require("node-modules/uview-ui/components/u-checkbox-group/u-checkbox-group.js");