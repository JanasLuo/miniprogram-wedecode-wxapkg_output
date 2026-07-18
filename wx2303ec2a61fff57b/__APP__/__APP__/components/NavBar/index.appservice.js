$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-bar__content'])
Z([a,[3,'height: '],[[7],[3,'navBarHeight']],[3,'px;']])
Z([[7],[3,'useContentSlot']])
Z([3,'goBack'])
Z([3,'nav-bar__left'])
Z([a,[3,'color: '],[[7],[3,'frontColor']]])
Z([[7],[3,'leftArrow']])
Z([3,'left'])
Z([3,'nav-bar__title'])
Z([a,z[5][1],z[5][2]])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[2,'&&'],[[7],[3,'fixed']],[[7],[3,'placeholderElement']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./components/NavBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var tAF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,2,e,s,gg)){eBF.wxVkey=1
var bCF=_n('slot')
_(eBF,bCF)
}
else{eBF.wxVkey=2
var oDF=_mz(z,'view',['bind:tap',3,'class',1,'style',2],[],e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,6,e,s,gg)){xEF.wxVkey=1
}
else{xEF.wxVkey=2
var oFF=_n('slot')
_rz(z,oFF,'name',7,e,s,gg)
_(xEF,oFF)
}
xEF.wxXCkey=1
_(eBF,oDF)
var fGF=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,10,e,s,gg)){cHF.wxVkey=1
}
else{cHF.wxVkey=2
var hIF=_n('slot')
_rz(z,hIF,'name',11,e,s,gg)
_(cHF,hIF)
}
cHF.wxXCkey=1
_(eBF,fGF)
}
eBF.wxXCkey=1
_(r,tAF)
var a0E=_v()
_(r,a0E)
if(_oz(z,12,e,s,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/NavBar/index.wxml'] = [$gwx_XC_18, './components/NavBar/index.wxml'];else __wxAppCode__['components/NavBar/index.wxml'] = $gwx_XC_18( './components/NavBar/index.wxml' );
	;__wxRoute = "components/NavBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/NavBar/index.js";define("components/NavBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("@/common/index.js"),t=getApp();Component({properties:{backgroundColor:{type:String,value:"#fff"},fixed:Boolean,placeholderElement:Boolean,leftArrow:Boolean,title:String,useContentSlot:Boolean,customStyle:String,frontColor:{type:String,value:"#000000"}},data:{navBarHeight:t.globalData.navBarHeight,navBarSafeAreaRight:t.globalData.navBarSafeAreaRight,statusBarHeight:t.globalData.statusBarHeight,menuButtonPadding:t.globalData.menuButtonPadding},methods:{goBack:a.goBack}});
},{isPage:false,isComponent:true,currentFile:'components/NavBar/index.js'});require("components/NavBar/index.js");