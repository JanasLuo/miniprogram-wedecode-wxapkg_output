$gwx58_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_43 || [];
function gz$gwx58_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'new-dialog-content'])
Z([[2,'&&'],[[7],[3,'button_list']],[[6],[[7],[3,'button_list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_43=true;
var x=['./shangou2/package/preview/new-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_43_1()
var tG2=_v()
_(r,tG2)
if(_oz(z,0,e,s,gg)){tG2.wxVkey=1
var eH2=_n('view')
_rz(z,eH2,'class',1,e,s,gg)
var oJ2=_n('slot')
_(eH2,oJ2)
var bI2=_v()
_(eH2,bI2)
if(_oz(z,2,e,s,gg)){bI2.wxVkey=1
}
bI2.wxXCkey=1
_(tG2,eH2)
}
tG2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/package/preview/new-dialog/index.wxml'] = [$gwx58_XC_43, './shangou2/package/preview/new-dialog/index.wxml'];else __wxAppCode__['shangou2/package/preview/new-dialog/index.wxml'] = $gwx58_XC_43( './shangou2/package/preview/new-dialog/index.wxml' );
	;__wxRoute = "shangou2/package/preview/new-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/package/preview/new-dialog/index.js";define("shangou2/package/preview/new-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={properties:{show:{type:Boolean,value:!1},readyEvent:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0},button_list:{type:Array,value:[]},title:{type:String}},data:{},attached:function(){this.data.readyEvent&&this.triggerEvent("readyEvent")},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},submitAction:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("submitAction",e)}}};Component(t);
},{isPage:false,isComponent:true,currentFile:'shangou2/package/preview/new-dialog/index.js'});require("shangou2/package/preview/new-dialog/index.js");