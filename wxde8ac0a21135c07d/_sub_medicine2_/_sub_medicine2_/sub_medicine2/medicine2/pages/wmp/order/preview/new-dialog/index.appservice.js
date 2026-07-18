$gwx64_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_23 || [];
function gz$gwx64_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'new-dialog-content'])
Z([[2,'&&'],[[7],[3,'button_list']],[[6],[[7],[3,'button_list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_23=true;
var x=['./sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_23_1()
var o6T=_v()
_(r,o6T)
if(_oz(z,0,e,s,gg)){o6T.wxVkey=1
var x7T=_n('view')
_rz(z,x7T,'class',1,e,s,gg)
var f9T=_n('slot')
_(x7T,f9T)
var o8T=_v()
_(x7T,o8T)
if(_oz(z,2,e,s,gg)){o8T.wxVkey=1
}
o8T.wxXCkey=1
_(o6T,x7T)
}
o6T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.wxml'] = [$gwx64_XC_23, './sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.wxml'];else __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.wxml'] = $gwx64_XC_23( './sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.wxml' );
	;__wxRoute = "sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.js";define("sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={properties:{show:{type:Boolean,value:!1},readyEvent:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0},button_list:{type:Array,value:[]},title:{type:String}},data:{},attached:function(){this.data.readyEvent&&this.triggerEvent("readyEvent")},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},submitAction:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("submitAction",e)}}};Component(t);
},{isPage:false,isComponent:true,currentFile:'sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.js'});require("sub_medicine2/medicine2/pages/wmp/order/preview/new-dialog/index.js");