$gwx1_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_42 || [];
function gz$gwx1_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-ecbdf028'])
Z([[7],[3,'mask']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-ecbdf028'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'onClickOverlay']]]]]]]]])
Z([[7],[3,'show']])
Z([3,'4cf8cc34-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_42=true;
var x=['./pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_42_1()
var cUJ=_n('view')
_rz(z,cUJ,'class',0,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,1,e,s,gg)){oVJ.wxVkey=1
var lWJ=_mz(z,'overlay',['bind:__l',2,'bind:click',1,'class',2,'data-event-opts',3,'show',4,'vueId',5],[],e,s,gg)
_(oVJ,lWJ)
}
var aXJ=_n('slot')
_(cUJ,aXJ)
oVJ.wxXCkey=1
oVJ.wxXCkey=3
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'] = [$gwx1_XC_42, './pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/mp-popup/index.wxml'] = $gwx1_XC_42( './pages/asyncCom/stock-ui/mp/mp-popup/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/mp-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/mp-popup/index.js";define("pages/asyncCom/stock-ui/mp/mp-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/mp-popup/index"],{6186:function(e,o,n){},"6e6b":function(e,o,n){var t=n("6186");n.n(t).a},ba2d:function(e,o,n){n.r(o);var t={name:"MpPopup",components:{Overlay:function(){n.e("/pages/asyncCom/stock-ui/mp/overlay/index").then(function(){return resolve(n("2ffc"))}.bind(null,n)).catch(n.oe)}},props:{show:Boolean,mask:{type:Boolean,default:!0},customClass:{type:String,default:""},position:{type:String,default:"center"},transition:{type:String,default:""},maskClosable:{type:Boolean,default:!1}},methods:{onClickOverlay:function(){this.maskClosable&&this.$emit("clickOverlay")}}},p=(n("6e6b"),n("2877")),a=Object(p.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"ecbdf028",null);o.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component",{"/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component":function(e,o,n){n("543d").createComponent(n("ba2d"))}},[["/pages/asyncCom/stock-ui/mp/mp-popup/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/mp-popup/index.js'});require("pages/asyncCom/stock-ui/mp/mp-popup/index.js");