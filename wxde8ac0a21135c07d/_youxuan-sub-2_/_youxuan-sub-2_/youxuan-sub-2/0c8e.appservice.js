$gwx45_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_11 || [];
function gz$gwx45_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'priceReductionText']])
Z([1,102])
Z([[7],[3,'picUrl']])
Z([1,662])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_11=true;
var x=['./youxuan-sub-2/0c8e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_11_1()
var cFH=_v()
_(r,cFH)
if(_oz(z,0,e,s,gg)){cFH.wxVkey=1
var hGH=_mz(z,'cfcj',['height',1,'imageUrl',1,'width',2],[],e,s,gg)
_(cFH,hGH)
}
cFH.wxXCkey=1
cFH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/0c8e.wxml'] = [$gwx45_XC_11, './youxuan-sub-2/0c8e.wxml'];else __wxAppCode__['youxuan-sub-2/0c8e.wxml'] = $gwx45_XC_11( './youxuan-sub-2/0c8e.wxml' );
	;__wxRoute = "youxuan-sub-2/0c8e";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/0c8e.js";define("youxuan-sub-2/0c8e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=require("./24f9.js");e().yx_req("./b8a1.js")(t),(0,i.defineComponent)({properties:{priceReductionInfo:{type:Object,value:null}},observers:{priceReductionInfo:function(e){if(e){var t=e.lineChartImageUrlList||[];if(this.data.priceReductionText!==e.priceReductionText){var i=Math.floor(Math.random()*t.length),r=e.lineChartImageUrlList[i]||"https://p1.meituan.net/travelcube/6bc54acbcf3d5ff77dbe6a1b66cf28054880.png";this.setData({picUrl:r,priceReductionText:e.priceReductionText||""})}}}},data:{priceReductionText:"",picUrl:""}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/0c8e.js'});require("youxuan-sub-2/0c8e.js");