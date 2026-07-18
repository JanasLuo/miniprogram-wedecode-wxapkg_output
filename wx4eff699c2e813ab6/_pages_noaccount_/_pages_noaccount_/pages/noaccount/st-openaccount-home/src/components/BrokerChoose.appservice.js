$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'broker-choose _div data-v-0d5384b4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickEvent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'curBrokerItem']],[3,'maintain']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'curBrokerItem']],[3,'disableSwitch']]],[[2,'>'],[[6],[[7],[3,'applyBrokerList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var aZ=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = [$gwx3_XC_3, './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = $gwx3_XC_3( './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/BrokerChoose";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js";define("pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose"],{"2d91":function(e,o,t){t.r(o);var n=t("ed09"),c={props:{curBrokerCode:{type:[String,Number],default:""},curBrokerItem:{type:Object,default:function(){return{}}},showStatus:{type:Object,default:function(){return{}}},applyBrokerList:{type:Array,default:function(){return[]}}},setup:function(e,o){var t=o.emit;return{clickEvent:function(){t("click")},stockBridge:Object(n.inject)("stockBridge",{}),isLite:!0}}},r=(t("b307"),t("2877")),s=Object(r.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"0d5384b4",null);o.default=s.exports},7191:function(e,o,t){},b307:function(e,o,t){var n=t("7191");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component",{"/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component":function(e,o,t){t("543d").createComponent(t("2d91"))}},[["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js'});require("pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js");