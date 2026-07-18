$gwx45_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_108 || [];
function gz$gwx45_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_108_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_108=true;
var x=['./youxuan-sub-2/8036.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_108_1()
var lCHB=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var aDHB=_v()
_(lCHB,aDHB)
if(_oz(z,2,e,s,gg)){aDHB.wxVkey=1
var tEHB=_v()
_(aDHB,tEHB)
if(_oz(z,3,e,s,gg)){tEHB.wxVkey=1
var eFHB=_mz(z,'aebi',['class',4,'isBlockImg',1,'mode',2,'src',3,'webpConf',4],[],e,s,gg)
_(tEHB,eFHB)
}
else{tEHB.wxVkey=2
}
tEHB.wxXCkey=1
tEHB.wxXCkey=3
}
aDHB.wxXCkey=1
aDHB.wxXCkey=3
_(r,lCHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/8036.wxml'] = [$gwx45_XC_108, './youxuan-sub-2/8036.wxml'];else __wxAppCode__['youxuan-sub-2/8036.wxml'] = $gwx45_XC_108( './youxuan-sub-2/8036.wxml' );
	;__wxRoute = "youxuan-sub-2/8036";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/8036.js";define("youxuan-sub-2/8036.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(t)({properties:{loadingText:{type:String,value:"正在寻找你喜爱的商品"},textStyle:String,icon:{type:String,value:"https://p0.meituan.net/mallimgs/7fccf85fdd6d8534198e6d1bc61ef9cd3570.png"},showLoading:{type:Boolean},showError:Boolean,errorTip:String},methods:{retry:function(){this.data.showError&&this.triggerEvent("retry")}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/8036.js'});require("youxuan-sub-2/8036.js");