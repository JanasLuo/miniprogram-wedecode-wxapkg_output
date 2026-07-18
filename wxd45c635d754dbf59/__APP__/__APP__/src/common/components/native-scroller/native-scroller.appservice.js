$gwx_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_55 || [];
function gz$gwx_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wxs']],[3,'onTouchEnd']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'wxs']],[3,'onTouchStart']])
Z([[6],[[7],[3,'wxs']],[3,'setMax']])
Z([[6],[[7],[3,'wxs']],[3,'setMin']])
Z([[6],[[7],[3,'wxs']],[3,'setY']])
Z([a,[3,'native-scroller '],[[7],[3,'className']]])
Z([[7],[3,'max']])
Z([[7],[3,'min']])
Z([a,[3,'height: '],[[7],[3,'contentHeight']],[3,'px;']])
Z([[7],[3,'y']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_55=true;
var x=['./src/common/components/native-scroller/native-scroller.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_55_1()
var o0C=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'change:max',2,'change:min',3,'change:y',4,'class',5,'max',6,'min',7,'style',8,'y',9],[],e,s,gg)
var lAD=_n('slot')
_(o0C,lAD)
_(r,o0C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['src/common/components/native-scroller/native-scroller.wxml'] = [$gwx_XC_55, './src/common/components/native-scroller/native-scroller.wxml'];else __wxAppCode__['src/common/components/native-scroller/native-scroller.wxml'] = $gwx_XC_55( './src/common/components/native-scroller/native-scroller.wxml' );
	;__wxRoute = "src/common/components/native-scroller/native-scroller";__wxRouteBegin = true;__wxAppCurrentFile__="src/common/components/native-scroller/native-scroller.js";define("src/common/components/native-scroller/native-scroller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
require("./../../../../runtime.js"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[211],{856:function(e,p,u){u(857),Component({properties:{y:{type:Number,value:0},min:{type:Number,value:0},max:{type:Number,value:0},className:{type:String,value:""}}})},857:function(e,p,u){}},[[856,0]]]);
},{isPage:false,isComponent:true,currentFile:'src/common/components/native-scroller/native-scroller.js'});require("src/common/components/native-scroller/native-scroller.js");