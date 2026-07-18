$gwx41_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_87 || [];
function gz$gwx41_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'countDownState']],[1,3]])
Z([[7],[3,'countDownTime']])
Z([3,'count-down-border ml_6'])
Z([3,'count-down-num'])
Z([3,'count-down-style'])
Z(z[4])
Z(z[3])
Z(z[1])
Z([3,'new-custom'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_87=true;
var x=['./youxuan-sub-5/d545.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_87_1()
var oR0=_v()
_(r,oR0)
if(_oz(z,0,e,s,gg)){oR0.wxVkey=1
var fS0=_v()
_(oR0,fS0)
if(_oz(z,1,e,s,gg)){fS0.wxVkey=1
var cT0=_mz(z,'ejff',['class',2,'customerClassDay',1,'customerClassDayunit',2,'customerClassDot',3,'customerClassNum',4,'endTime',5,'scene',6,'showDays',7],[],e,s,gg)
_(fS0,cT0)
}
fS0.wxXCkey=1
fS0.wxXCkey=3
}
oR0.wxXCkey=1
oR0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/d545.wxml'] = [$gwx41_XC_87, './youxuan-sub-5/d545.wxml'];else __wxAppCode__['youxuan-sub-5/d545.wxml'] = $gwx41_XC_87( './youxuan-sub-5/d545.wxml' );
	;__wxRoute = "youxuan-sub-5/d545";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/d545.js";define("youxuan-sub-5/d545.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,n=require("./24f9.js"),i=(e().yx_req("./b8a1.js")(t),{1:"距开始仅剩",2:"距结束仅剩",3:"活动已结束"});(0,n.defineComponent)(new function(){this.properties={countDownTime:{type:Number,value:0},countDownState:{type:Number,value:0,observer:function(e){this.setData({countDownTitle:i[e]})}}},this.data={countDownTitle:""}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/d545.js'});require("youxuan-sub-5/d545.js");