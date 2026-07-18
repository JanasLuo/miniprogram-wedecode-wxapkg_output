$gwx6_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_48 || [];
function gz$gwx6_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'clickHide'])
Z([3,'background_screen'])
Z(z[0])
Z([3,'clickContent'])
Z([3,'content'])
Z([[6],[[7],[3,'specinfo']],[3,'lastMonthDealPrice']])
Z([1,true])
Z([[7],[3,'specinfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_48=true;
var x=['./package2/tools/final-price/components/inquiry-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_48_1()
var cOP=_v()
_(r,cOP)
if(_oz(z,0,e,s,gg)){cOP.wxVkey=1
var oPP=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,3,e,s,gg)){lQP.wxVkey=1
var aRP=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,6,e,s,gg)){tSP.wxVkey=1
var eTP=_mz(z,'car-info',['hidechange',7,'specinfo',1],[],e,s,gg)
_(tSP,eTP)
}
else{tSP.wxVkey=2
}
tSP.wxXCkey=1
tSP.wxXCkey=3
_(lQP,aRP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
_(cOP,oPP)
}
cOP.wxXCkey=1
cOP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/tools/final-price/components/inquiry-success/index.wxml'] = [$gwx6_XC_48, './package2/tools/final-price/components/inquiry-success/index.wxml'];else __wxAppCode__['package2/tools/final-price/components/inquiry-success/index.wxml'] = $gwx6_XC_48( './package2/tools/final-price/components/inquiry-success/index.wxml' );
	;__wxRoute = "package2/tools/final-price/components/inquiry-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/tools/final-price/components/inquiry-success/index.js";define("package2/tools/final-price/components/inquiry-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{specinfo:{type:Object}},data:{isShow:!1},methods:{showPopup:function(){this.setData({isShow:!0})},clickHide:function(){this.setData({isShow:!1})},clickContent:function(){console.log("clickContent")},continueInquiry:function(){this.triggerEvent("inquiry"),this.clickHide()}}});
},{isPage:false,isComponent:true,currentFile:'package2/tools/final-price/components/inquiry-success/index.js'});require("package2/tools/final-price/components/inquiry-success/index.js");