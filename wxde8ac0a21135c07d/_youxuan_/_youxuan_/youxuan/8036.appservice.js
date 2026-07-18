$gwx38_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_43 || [];
function gz$gwx38_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'retry'])
Z([3,'scene-loading'])
Z([[2,'||'],[[7],[3,'showLoading']],[[7],[3,'showError']]])
Z([[7],[3,'showLoading']])
Z([3,'scene-loading__icon'])
Z([1,true])
Z([3,'scaleToFill'])
Z([[7],[3,'icon']])
Z([[9],[[8],'width',[1,'30rpx']],[[8],'height',[1,'30rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_43=true;
var x=['./youxuan/8036.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_43_1()
var cZW=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var h1W=_v()
_(cZW,h1W)
if(_oz(z,2,e,s,gg)){h1W.wxVkey=1
var o2W=_v()
_(h1W,o2W)
if(_oz(z,3,e,s,gg)){o2W.wxVkey=1
var c3W=_mz(z,'aebi',['class',4,'isBlockImg',1,'mode',2,'src',3,'webpConf',4],[],e,s,gg)
_(o2W,c3W)
}
else{o2W.wxVkey=2
}
o2W.wxXCkey=1
o2W.wxXCkey=3
}
h1W.wxXCkey=1
h1W.wxXCkey=3
_(r,cZW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/8036.wxml'] = [$gwx38_XC_43, './youxuan/8036.wxml'];else __wxAppCode__['youxuan/8036.wxml'] = $gwx38_XC_43( './youxuan/8036.wxml' );
	;__wxRoute = "youxuan/8036";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/8036.js";define("youxuan/8036.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./7ef8.js").Component;require("./b8a1.js")(e)({properties:{loadingText:{type:String,value:"正在寻找你喜爱的商品"},textStyle:String,icon:{type:String,value:"https://p0.meituan.net/mallimgs/7fccf85fdd6d8534198e6d1bc61ef9cd3570.png"},showLoading:{type:Boolean},showError:Boolean,errorTip:String},methods:{retry:function(){this.data.showError&&this.triggerEvent("retry")}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/8036.js'});require("youxuan/8036.js");