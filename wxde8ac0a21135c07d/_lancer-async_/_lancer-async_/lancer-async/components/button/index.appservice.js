$gwx14_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_8 || [];
function gz$gwx14_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_8=true;
var x=['./lancer-async/components/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/button/index.wxml'] = [$gwx14_XC_8, './lancer-async/components/button/index.wxml'];else __wxAppCode__['lancer-async/components/button/index.wxml'] = $gwx14_XC_8( './lancer-async/components/button/index.wxml' );
	;__wxRoute = "lancer-async/components/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/button/index.js";define("lancer-async/components/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../utils/utils.js");Component({properties:{selected:{type:Boolean,default:!1},share:{type:Boolean,default:!1},text:{type:String,default:"点击"},styles:{type:Object,default:function(){return{color:"#fff",background:"#fa5939",fontsize:30,width:0,height:20,borderRadius:0}}},layout:{type:Object,default:function(){return{position:"relative",left:0,top:0}}},padding:{type:Object,default:function(){return{left:10,top:10,right:10,bottom:10}}},link:{type:String,default:""},linkL:{type:Object},lancer:{type:Object}},data:{isShare:""},methods:{jump:function(){var t=this.data,a=t.link,n=t.linkL,r=(0,e.getJumpUrl)(a,n);(0,e.handleJump)(r,this.data.lancer)}},attached:function(){if(this.data.link&&"{"===this.data.link[0]){var e=null;try{e=JSON.parse(this.data.link)}catch(t){}null!==e&&e.hasOwnProperty("event")&&e.hasOwnProperty("props")&&"string"==typeof e.event&&"object"===t(e.props)&&"share"===e.event&&this.setData({isShare:e.event})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/button/index.js'});require("lancer-async/components/button/index.js");