$gwx1_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_45 || [];
function gz$gwx1_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[5],[1,'mp-overlay']],[1,'_div']],[1,'data-v-50f00447']],[[7],[3,'customClass']]]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClick']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'show']]])
Z([[2,'+'],[[2,'+'],[1,'z-index:'],[[7],[3,'zIndex']]],[1,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_45=true;
var x=['./pages/asyncCom/stock-ui/mp/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_45_1()
var bSK=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1,'data-event-opts',2,'hidden',3,'style',4],[],e,s,gg)
var oTK=_n('slot')
_(bSK,oTK)
_(r,bSK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stock-ui/mp/overlay/index.wxml'] = [$gwx1_XC_45, './pages/asyncCom/stock-ui/mp/overlay/index.wxml'];else __wxAppCode__['pages/asyncCom/stock-ui/mp/overlay/index.wxml'] = $gwx1_XC_45( './pages/asyncCom/stock-ui/mp/overlay/index.wxml' );
	;__wxRoute = "pages/asyncCom/stock-ui/mp/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stock-ui/mp/overlay/index.js";define("pages/asyncCom/stock-ui/mp/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stock-ui/mp/overlay/index"],{"2a39":function(e,n,o){},"2ffc":function(e,n,o){o.r(n);var t={components:{},props:{show:Boolean,customStyle:String,customClass:{type:String,default:""},duration:{type:Number,default:300},zIndex:{type:Number,default:100}},watch:{show:{handler:function(e){},immediate:!0}},methods:{onClick:function(){this.$emit("click")},fn:function(){}}},a=(o("ec3f"),o("2877")),c=Object(a.a)(t,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(n){return n.stopPropagation(),e.fn(n)})}),[],!1,null,"50f00447",null);n.default=c.exports},ec3f:function(e,n,o){var t=o("2a39");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stock-ui/mp/overlay/index-create-component",{"/pages/asyncCom/stock-ui/mp/overlay/index-create-component":function(e,n,o){o("543d").createComponent(o("2ffc"))}},[["/pages/asyncCom/stock-ui/mp/overlay/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stock-ui/mp/overlay/index.js'});require("pages/asyncCom/stock-ui/mp/overlay/index.js");