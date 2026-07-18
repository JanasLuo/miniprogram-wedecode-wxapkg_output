$gwx92_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_45 || [];
function gz$gwx92_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-83993dc6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onClose']],[[4],[[5],[[4],[[5],[1,'onClose']]]]]]]]])
Z([[7],[3,'needShow']])
Z([3,'5d154038-1'])
Z([[4],[[5],[1,'content']]])
Z([3,'580rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_45=true;
var x=['./powerbank/components/customModal/authorizationModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_45_1()
var fOL=_mz(z,'base-modal',['bind:__l',0,'bind:onClose',1,'class',1,'data-event-opts',2,'visible',3,'vueId',4,'vueSlots',5,'width',6],[],e,s,gg)
_(r,fOL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/customModal/authorizationModal.wxml'] = [$gwx92_XC_45, './powerbank/components/customModal/authorizationModal.wxml'];else __wxAppCode__['powerbank/components/customModal/authorizationModal.wxml'] = $gwx92_XC_45( './powerbank/components/customModal/authorizationModal.wxml' );
	;__wxRoute = "powerbank/components/customModal/authorizationModal";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/customModal/authorizationModal.js";define("powerbank/components/customModal/authorizationModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(n.webpackJsonp=n.webpackJsonp||[]).push([["components/customModal/authorizationModal"],{"019d":function(n,t,o){var e=o("adbf");o.n(e).a},"0e8c":function(n,t,o){o.r(t);var e=o("4619"),c=o.n(e);for(var a in e)"default"!==a&&function(n){o.d(t,n,(function(){return e[n]}))}(a);t.default=c.a},4619:function(n,t,o){(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={components:{BaseModal:function(){o.e("components/customModal/baseModal").then(function(){return resolve(o("d9d2"))}.bind(null,o)).catch(o.oe)}},props:{needShow:{type:Boolean,default:function(){return!1}},title:{type:String,default:function(){return"购宝说明"}},text:{type:String,default:function(){return""}}},data:function(){return{select:!1}},methods:{onClose:function(){console.log("关闭"),this.$emit("onClose")},onReceiveConfirm:function(){console.log("授权后 确认"),this.select?this.$emit("onReceiveConfirm"):n.showToast({title:"请选择我已阅读并同意",icon:"none"})},onUnreceiveConfirm:function(){console.log("未授权 确认"),this.$emit("onUnreceiveConfirm")},toggleSelect:function(){this.select=!this.select}}};t.default=e}).call(this,o("543d").default)},"77df":function(n,t,o){o.r(t);var e=o("c65a"),c=o("0e8c");for(var a in c)"default"!==a&&function(n){o.d(t,n,(function(){return c[n]}))}(a);o("019d");var i=o("f0c5"),u=Object(i.a)(c.default,e.b,e.c,!1,null,"83993dc6",null,!1,e.a,void 0);t.default=u.exports},adbf:function(n,t,o){},c65a:function(n,t,o){o.d(t,"b",(function(){return e})),o.d(t,"c",(function(){return c})),o.d(t,"a",(function(){}));var e=function(){var n=this.$createElement;this._self._c},c=[]}}]),(n.webpackJsonp=n.webpackJsonp||[]).push(["components/customModal/authorizationModal-create-component",{"components/customModal/authorizationModal-create-component":function(n,t,o){o("543d").createComponent(o("77df"))}},[["components/customModal/authorizationModal-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/customModal/authorizationModal.js'});require("powerbank/components/customModal/authorizationModal.js");