$gwx96_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_115 || [];
function gz$gwx96_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'theme']],[[6],[[7],[3,'DETAIL_THEME']],[3,'PAINTING']]])
Z([[2,'==='],[[7],[3,'theme']],[[6],[[7],[3,'DETAIL_THEME']],[3,'NORMAL']]])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_115=true;
var x=['./mtMall/pages/commodityDetail/components/platformEndorseModule/index.wxml','./theme/wxml/painting.wxml','./theme/wxml/normal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_115_1()
var cQMB=_v()
_(r,cQMB)
if(_oz(z,0,e,s,gg)){cQMB.wxVkey=1
var lSMB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,cQMB,gg);
lSMB.pop()
}
var oRMB=_v()
_(r,oRMB)
if(_oz(z,1,e,s,gg)){oRMB.wxVkey=1
var aTMB=e_[x[0]].j
_ic(x[2],e_,x[0],e,s,oRMB,gg);
aTMB.pop()
}
cQMB.wxXCkey=1
oRMB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/pages/commodityDetail/components/platformEndorseModule/index.wxml'] = [$gwx96_XC_115, './mtMall/pages/commodityDetail/components/platformEndorseModule/index.wxml'];else __wxAppCode__['mtMall/pages/commodityDetail/components/platformEndorseModule/index.wxml'] = $gwx96_XC_115( './mtMall/pages/commodityDetail/components/platformEndorseModule/index.wxml' );
	;__wxRoute = "mtMall/pages/commodityDetail/components/platformEndorseModule/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/pages/commodityDetail/components/platformEndorseModule/index.js";define("mtMall/pages/commodityDetail/components/platformEndorseModule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/component.js")),r=e(require("../../../../utils/constantConfig.js")).default.DETAIL_THEME;(0,t.default)({properties:{platformEndorseInfo:{type:Object,value:{}},theme:{type:"String",value:""},platformEndorseLow:{type:Boolean,value:!1}},observers:{"platformEndorseInfo.rotationTime":function(e){return this.setData({interval:"number"==typeof e&&e?1e3*e:3e3}),e}},data:{imgUrl:["http://p0.meituan.net/scarlett/2f5f3656385eea6925dfd15f17c1e8891237.png","http://p1.meituan.net/scarlett/ef91d1e99292d9304c40c5e0cb5526ce2266.png","http://p1.meituan.net/scarlett/ef29813db95ede4d70ffaecabaa219b62268.png"],DETAIL_THEME:r,interval:3e3},methods:{clickPlatformEndorse:function(){this.triggerEvent("clickPlatformEndorse")},forbid:function(){}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/pages/commodityDetail/components/platformEndorseModule/index.js'});require("mtMall/pages/commodityDetail/components/platformEndorseModule/index.js");