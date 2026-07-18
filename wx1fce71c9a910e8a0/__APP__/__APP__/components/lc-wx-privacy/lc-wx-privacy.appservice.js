$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-698fd38c'])
Z([1,true])
Z([3,'bottom'])
Z(z[2])
Z([[7],[3,'innerShow']])
Z([3,'6a524e9c-1'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./components/lc-wx-privacy/lc-wx-privacy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var tSB=_mz(z,'lc-popup',['bind:__l',0,'class',1,'overlay',1,'position',2,'round',3,'visiable',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var eTB=_n('slot')
_(tSB,eTB)
_(r,tSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/lc-wx-privacy/lc-wx-privacy.wxml'] = [$gwx_XC_8, './components/lc-wx-privacy/lc-wx-privacy.wxml'];else __wxAppCode__['components/lc-wx-privacy/lc-wx-privacy.wxml'] = $gwx_XC_8( './components/lc-wx-privacy/lc-wx-privacy.wxml' );
	;__wxRoute = "components/lc-wx-privacy/lc-wx-privacy";__wxRouteBegin = true;__wxAppCurrentFile__="components/lc-wx-privacy/lc-wx-privacy.js";define("components/lc-wx-privacy/lc-wx-privacy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/lc-wx-privacy/lc-wx-privacy"],{"0cc9":function(n,e,t){var o=t("90ab");t.n(o).a},"6e08":function(n,e,t){t.d(e,"b",(function(){return c})),t.d(e,"c",(function(){return i})),t.d(e,"a",(function(){return o}));var o={lcPopup:function(){return t.e("components/lc-popup/lc-popup").then(t.bind(null,"a1a7"))}},c=function(){this.$createElement;this._self._c},i=[]},8997:function(n,e,t){var o;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var c=new Set,i=new Set;wx.onNeedPrivacyAuthorization&&wx.onNeedPrivacyAuthorization((function(n){console.log("触发 onNeedPrivacyAuthorization"),"function"==typeof o&&o(n)}));var a=function(n){i.forEach((function(e){n!==e&&e()}))},r={name:"lc-wx-privacy",data:function(){return{innerShow:!1,urlTitle:"《用户隐私保护指引》"}},props:{title:{type:String,default:"用户隐私授权"},desc1:{type:String,default:"感谢您使用本产品，您使用本产品时应当阅读井同意"},desc2:{type:String,default:"当您点击同意并开始使用产品服务时，即表示你已理解并同息该条款内容，该条款将对您产生法律约束力。如您拒绝，部分功能将可能无法使用。"}},methods:{handleAgree:function(){this.innerShow=!1,c.forEach((function(n){n({event:"agree",buttonId:"agree-btn"})})),c.clear(),this.$emit("agree")},handleDisagree:function(){this.innerShow=!1,c.forEach((function(n){n({event:"disagree"})})),c.clear(),this.$emit("disagree")},openPrivacyContract:function(){wx.openPrivacyContract({complete:function(n){console.log("打开微信隐私协议",n)}})}},mounted:function(){var n=this,e=function(){n.innerShow=!1};o=function(t){c.add(t),n.innerShow=!0,a(e)},this.closePopUp=e,i.add(this.closePopUp)},onPageShow:function(){var n=this;this.closePopUp&&(o=function(e){c.add(e),n.innerShow=!0,a(n.closePopUp)})}};e.default=r},"90ab":function(n,e,t){},b1cf:function(n,e,t){t.r(e);var o=t("8997"),c=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=c.a},bec2:function(n,e,t){t.r(e);var o=t("6e08"),c=t("b1cf");for(var i in c)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return c[n]}))}(i);t("0cc9");var a=t("f0c5"),r=Object(a.a)(c.default,o.b,o.c,!1,null,"698fd38c",null,!1,o.a,void 0);e.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/lc-wx-privacy/lc-wx-privacy-create-component",{"components/lc-wx-privacy/lc-wx-privacy-create-component":function(n,e,t){t("543d").createComponent(t("bec2"))}},[["components/lc-wx-privacy/lc-wx-privacy-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/lc-wx-privacy/lc-wx-privacy.js'});require("components/lc-wx-privacy/lc-wx-privacy.js");