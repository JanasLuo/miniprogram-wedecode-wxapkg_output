$gwx96_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_10 || [];
function gz$gwx96_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([[7],[3,'showCloseBtn']])
Z([3,'closeBar'])
Z([3,'close-box'])
Z([3,'courier-arrival-close'])
Z([[7],[3,'closeUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_10=true;
var x=['./mtMall/components/commonBottomBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_10_1()
var xWI=_v()
_(r,xWI)
if(_oz(z,0,e,s,gg)){xWI.wxVkey=1
var oXI=_v()
_(xWI,oXI)
if(_oz(z,1,e,s,gg)){oXI.wxVkey=1
var fYI=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var cZI=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(fYI,cZI)
_(oXI,fYI)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
}
xWI.wxXCkey=1
xWI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/commonBottomBar/index.wxml'] = [$gwx96_XC_10, './mtMall/components/commonBottomBar/index.wxml'];else __wxAppCode__['mtMall/components/commonBottomBar/index.wxml'] = $gwx96_XC_10( './mtMall/components/commonBottomBar/index.wxml' );
	;__wxRoute = "mtMall/components/commonBottomBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/commonBottomBar/index.js";define("mtMall/components/commonBottomBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{display:{type:Boolean,value:!1},descText:{type:String,value:""},styleString:{type:String,value:""},desctTextList:{type:Array,value:[]},textColor:{type:String,value:"#222426"},bgUrl:{type:String,value:"https://p0.meituan.net/scarlett/83d54dc2938f89dc1a80deca8f9f4ba32876.png"},closeUrl:{type:String,value:""},extClass:{type:String,value:""},zIndex:{type:Number,value:1e3},showCloseBtn:{type:Boolean,value:!1}},data:{},options:{addGlobalClass:!0},methods:{closeBar:function(){this.triggerEvent("closeBar")}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/commonBottomBar/index.js'});require("mtMall/components/commonBottomBar/index.js");