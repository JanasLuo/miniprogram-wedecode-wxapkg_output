$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isError']])
Z([3,'weak-img'])
Z([3,'../../dynamic/weak-network.svg'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./components/weak-network/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(o0,cAB)
}
else{o0.wxVkey=2
var oBB=_n('slot')
_(o0,oBB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/weak-network/index.wxml'] = [$gwx_XC_7, './components/weak-network/index.wxml'];else __wxAppCode__['components/weak-network/index.wxml'] = $gwx_XC_7( './components/weak-network/index.wxml' );
	;__wxRoute = "components/weak-network/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/weak-network/index.js";define("components/weak-network/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/util.js"),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,a=null;function s(e){this.detached||e.isConnected&&this.data.isError&&this.triggerEvent("retry")}t.getSystemInfo({success:function(e){a=e&&e.windowHeight&&e.screenHeight?e.windowHeight-e.screenHeight:-44}}),Component({properties:{isError:{type:Boolean,value:!1,observer:function(e,t){this.handleErrorChange(e,t)}},mode:{type:String,value:"component"},useCompBottom:{type:Boolean,value:!0},autoRetry:{type:Boolean,value:!1}},externalClasses:["container-class"],data:{pageOffsetY:a},attached:function(){var e=this;"page"!==this.data.mode||this.data.pageOffsetY||(a?this.setData({pageOffsetY:a}):t.getSystemInfo({success:function(t){var a;a=t&&t.windowHeight&&t.screenHeight?t.windowHeight-t.screenHeight:-44,e.setData({pageOffsetY:a})}})),this.data.autoRetry&&(this.handleNetworkStatusChange=s.bind(this),t.onNetworkStatusChange(this.handleNetworkStatusChange))},detached:function(){this.data.autoRetry&&(this.detached=!0,t.offNetworkStatusChange&&t.offNetworkStatusChange(this.handleNetworkStatusChange))},methods:{retry:function(){this.triggerEvent("retry")},handleErrorChange:function(t,a){t&&!a?(0,e.owlErrorReport)({key:"weak_network",tag:{status:"show"}}):!t&&a&&(0,e.owlErrorReport)({key:"weak_network",tag:{status:"hide"}})}}});
},{isPage:false,isComponent:true,currentFile:'components/weak-network/index.js'});require("components/weak-network/index.js");