$gwx20_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_0 || [];
function gz$gwx20_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'weui-toast'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'height:'],[[7],[3,'height']]])
Z([[2,'==='],[[7],[3,'type']],[1,'success']])
Z([[2,'==='],[[7],[3,'type']],[1,'fail']])
Z([[2,'==='],[[7],[3,'type']],[1,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_0=true;
var x=['./modules/tts/components/ui-toast/ui-toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/components/ui-toast/ui-toast.wxml'] = [$gwx20_XC_0, './modules/tts/components/ui-toast/ui-toast.wxml'];else __wxAppCode__['modules/tts/components/ui-toast/ui-toast.wxml'] = $gwx20_XC_0( './modules/tts/components/ui-toast/ui-toast.wxml' );
	;__wxRoute = "modules/tts/components/ui-toast/ui-toast";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/components/ui-toast/ui-toast.js";define("modules/tts/components/ui-toast/ui-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{hideshow:!1,hideLoading:!1},properties:{show:{type:Boolean,value:!1,observer:function(t){t||this.hideshow}},width:{type:String,value:"240rpx;"},height:{type:String,value:"240rpx;"},type:{type:String,value:""},title:{type:String,value:""}},openshow:function(){this.setData({show:!0})},hideshow:function(){var t=this;setTimeout((function(){t.setData({hideshow:!0}),setTimeout((function(){t.setData({show:!1,hideshow:!1})}),300)}),300)},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"ui-toast"});
},{isPage:false,isComponent:true,currentFile:'modules/tts/components/ui-toast/ui-toast.js'});require("modules/tts/components/ui-toast/ui-toast.js");