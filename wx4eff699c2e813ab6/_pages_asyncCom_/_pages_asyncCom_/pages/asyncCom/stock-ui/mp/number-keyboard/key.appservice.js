$gwx1_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_44 || [];
function gz$gwx1_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[1,'st-key']],[1,'_div']],[[7],[3,'getClass']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'==='],[[7],[3,'type']],[1,'delete']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_44=true;
var x=['./pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_44_1()
var aPK=_mz(z,'view',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,3,e,s,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'] = [$gwx1_XC_44, './pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml'] = $gwx1_XC_44( './pages/asyncCom/stock-ui/mp/number-keyboard/key.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/number-keyboard/key";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/number-keyboard/key.js";define("pages/asyncCom/stock-ui/mp/number-keyboard/key.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/number-keyboard/key"],{"09a9":function(e,t,o){o.r(t);var n={props:{type:{type:String,default:""},text:{type:[Number,String],default:""},color:{type:String,default:""},large:Boolean,loading:Boolean,simpleMode:Boolean},computed:{getClass:function(){return[this.color?"st-key--".concat(this.color):"",this.large?"st-key--large":"",this.active?"st-key--active":"","delete"===this.type||"clear"===this.type?"st-key--delete":"",this.simpleMode?"st-key--red":""]}},methods:{handlePressKey:function(e,t){this.$emit("press",e,t)}}},a=(o("2bc1"),o("2877")),s=Object(a.a)(n,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.handlePressKey(e.text,e.type)})}),[],!1,null,null,null);t.default=s.exports},"2bc1":function(e,t,o){var n=o("8356");o.n(n).a},8356:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component",{"/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component":function(e,t,o){o("543d").createComponent(o("09a9"))}},[["/pages/asyncCom/stock-ui/mp/number-keyboard/key-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/number-keyboard/key.js'});require("pages/asyncCom/stock-ui/mp/number-keyboard/key.js");