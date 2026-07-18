$gwx45_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_9 || [];
function gz$gwx45_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponInfo']])
Z([3,'right-coupon'])
Z([[7],[3,'showCountDown']])
Z([3,'updateTime'])
Z([[7],[3,'endTime']])
Z([[7],[3,'current']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_9=true;
var x=['./youxuan-sub-2/0be6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_9_1()
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',1,e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,2,e,s,gg)){oZG.wxVkey=1
var f1G=_mz(z,'ejff',['custom',-1,'bind:updateTime',3,'endTime',1],[],e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,5,e,s,gg)){c2G.wxVkey=1
}
c2G.wxXCkey=1
_(oZG,f1G)
}
else{oZG.wxVkey=2
var h3G=_v()
_(oZG,h3G)
if(_oz(z,6,e,s,gg)){h3G.wxVkey=1
}
h3G.wxXCkey=1
}
oZG.wxXCkey=1
oZG.wxXCkey=3
_(oXG,xYG)
}
oXG.wxXCkey=1
oXG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/0be6.wxml'] = [$gwx45_XC_9, './youxuan-sub-2/0be6.wxml'];else __wxAppCode__['youxuan-sub-2/0be6.wxml'] = $gwx45_XC_9( './youxuan-sub-2/0be6.wxml' );
	;__wxRoute = "youxuan-sub-2/0be6";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/0be6.js";define("youxuan-sub-2/0be6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=require("./24f9.js");e().yx_req("./b8a1.js")(t),(0,i.defineComponent)({properties:{couponInfo:{type:Object,value:null}},observers:{couponInfo:function(e){if(e){var t=e.endTime,i=e.priceLimit,r=e.title,n=e.reducePriceUnit,o=e.reducePriceCount,u=t-Date.now()<864e5;this.setData({showCountDown:u,priceLimit:i,title:r,endTime:t,reducePriceCount:o,reducePriceUnit:n})}}},data:{showCountDown:!1,priceLimit:"",title:"",reducePriceCount:"",reducePriceUnit:"",current:null},methods:{updateTime:function(e){this.setData({current:e.detail})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/0be6.js'});require("youxuan-sub-2/0be6.js");