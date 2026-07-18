$gwx97_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_44 || [];
function gz$gwx97_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-container'])
Z([[7],[3,'continueText']])
Z([[7],[3,'snapOrWait']])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_44=true;
var x=['./train/pages/grab-order-status/components/button-warper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_44_1()
var b9I=_n('view')
_rz(z,b9I,'class',0,e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,1,e,s,gg)){o0I.wxVkey=1
}
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,2,e,s,gg)){xAJ.wxVkey=1
}
var oBJ=_v()
_(b9I,oBJ)
if(_oz(z,3,e,s,gg)){oBJ.wxVkey=1
}
o0I.wxXCkey=1
xAJ.wxXCkey=1
oBJ.wxXCkey=1
_(r,b9I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = [$gwx97_XC_44, './train/pages/grab-order-status/components/button-warper/index.wxml'];else __wxAppCode__['train/pages/grab-order-status/components/button-warper/index.wxml'] = $gwx97_XC_44( './train/pages/grab-order-status/components/button-warper/index.wxml' );
	;__wxRoute = "train/pages/grab-order-status/components/button-warper/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-order-status/components/button-warper/index.js";define("train/pages/grab-order-status/components/button-warper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{speedUpData:{type:Object,default:{}},isShowSnappingupPackage:{type:Boolean,default:!1},activebarRate:{type:Number,default:0},continueText:{type:Boolean,default:!1},snapOrWait:{type:Boolean,default:!1},cancelText:{type:String,default:""}},data:{},methods:{buyBack:function(){this.triggerEvent("buyBack")},cancelOrder:function(){this.triggerEvent("cancelOrder")},continueOrder:function(){this.triggerEvent("continueOrder")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/grab-order-status/components/button-warper/index.js'});require("train/pages/grab-order-status/components/button-warper/index.js");