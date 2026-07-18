$gwx40_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_2 || [];
function gz$gwx40_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDesc']])
Z([3,'toggleDescription'])
Z([3,'top: -102rpx;'])
Z([1,true])
Z(z[0])
Z(z[3])
Z([3,'center'])
Z([3,'111'])
Z([3,'desc-pop'])
Z([3,'bitc-image'])
Z([3,'https://p0.meituan.net/mpe/660c441ac652b8bd71a199508a075df1121974.png'])
Z([[9],[[8],'height',[1,'150rpx']],[[8],'width',[1,'600rpx']]])
Z([3,'desc-pop-scroll'])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_2=true;
var x=['./youxuan-sub-3/055f.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_2_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'agde',['bind:close',1,'closeBtnStyle',1,'lockScroll',2,'show',3,'showCloseButton',4,'type',5,'zIndex',6],[],e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',8,e,s,gg)
var oFE=_mz(z,'aebi',['class',9,'src',1,'webpConf',2],[],e,s,gg)
_(cEE,oFE)
var lGE=_mz(z,'scroll-view',['scrollY',-1,'class',12],[],e,s,gg)
_(cEE,lGE)
_(oDE,cEE)
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/055f.wxml'] = [$gwx40_XC_2, './youxuan-sub-3/055f.wxml'];else __wxAppCode__['youxuan-sub-3/055f.wxml'] = $gwx40_XC_2( './youxuan-sub-3/055f.wxml' );
	;__wxRoute = "youxuan-sub-3/055f";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/055f.js";define("youxuan-sub-3/055f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,s=require("./_api.js").qw.Component,t=require("./c5d5.js");e().yx_req("./b8a1.js")(s)({data:{showDesc:!1,desc:""},attached:function(){this.cancel=(0,t.observerPop)(this)},detached:function(){this.cancel()},methods:{toggleDescription:function(){this.setData({showDesc:!this.data.showDesc})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/055f.js'});require("youxuan-sub-3/055f.js");