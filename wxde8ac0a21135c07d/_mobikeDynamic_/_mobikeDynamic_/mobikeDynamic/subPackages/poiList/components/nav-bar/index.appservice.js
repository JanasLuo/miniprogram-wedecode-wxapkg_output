$gwx37_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_56 || [];
function gz$gwx37_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navButtonTop']])
Z([[2,'==='],[[7],[3,'uiState']],[1,'poiList']])
Z([[7],[3,'showBackButton']])
Z([3,'goBack'])
Z([3,'nav-row-side left'])
Z([a,[3,'top:'],z[0],[3,'px;']])
Z([3,'personal-icon'])
Z([3,'../../../baseImages/back.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_56=true;
var x=['./mobikeDynamic/subPackages/poiList/components/nav-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_56_1()
var aL0=_v()
_(r,aL0)
if(_oz(z,0,e,s,gg)){aL0.wxVkey=1
var tM0=_v()
_(aL0,tM0)
if(_oz(z,1,e,s,gg)){tM0.wxVkey=1
var eN0=_v()
_(tM0,eN0)
if(_oz(z,2,e,s,gg)){eN0.wxVkey=1
var bO0=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var oP0=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(bO0,oP0)
_(eN0,bO0)
}
eN0.wxXCkey=1
eN0.wxXCkey=3
}
tM0.wxXCkey=1
tM0.wxXCkey=3
}
aL0.wxXCkey=1
aL0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/poiList/components/nav-bar/index.wxml'] = [$gwx37_XC_56, './mobikeDynamic/subPackages/poiList/components/nav-bar/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/poiList/components/nav-bar/index.wxml'] = $gwx37_XC_56( './mobikeDynamic/subPackages/poiList/components/nav-bar/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/poiList/components/nav-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/poiList/components/nav-bar/index.js";define("mobikeDynamic/subPackages/poiList/components/nav-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,e=require("../../../../utils/main");require("../../../../app"),(0,e.MComponent)({properties:{isMustCoverView:Boolean,uiState:{type:String,observer:function(){}}},data:{statusBarHeight:"",navHeight:"",navButtonTop:"",navButtonHeight:68,navButtonLeft:0,isMMP:!1,showBackButton:!0},hasClicked:!1,lifetimes:{attached:function(){var e,n,i,o,a,s;e=t.getSystemInfoSync()||{},n={};try{n=t.getMenuButtonBoundingClientRect&&t.getMenuButtonBoundingClientRect()}catch(e){}i=e.windowWidth||0,o=(e.model||"").toLowerCase(),a=26,n.top?a=n.top:/iphone/.test(o)&&(a=24,e.screenHeight>=812&&(a=48)),s=a+(n.height?n.height:32)/2-this.data.navButtonHeight/750*i/2,this.setData({navButtonTop:s,statusBarHeight:e.statusBarHeight,showBackButton:!0})}},methods:{goBack:function(){var e=this;e.hasClicked||(e.hasClicked=!0,setTimeout((function(){e.hasClicked=!1}),1e3),(getCurrentPages()||[]).length,t.navigateBack())}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/poiList/components/nav-bar/index.js'});require("mobikeDynamic/subPackages/poiList/components/nav-bar/index.js");