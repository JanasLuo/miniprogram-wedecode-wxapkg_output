$gwx35_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_101 || [];
function gz$gwx35_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'navigation-bar__inner '],[[2,'?:'],[[7],[3,'ios']],[1,'ios'],[1,'android']],[3,' '],[[2,'?:'],[[7],[3,'isPrivacy']],[1,'navigation-bar-privacy'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px;'],[[7],[3,'displayStyle']],[3,';'],[[7],[3,'innerPaddingRight']],[3,';'],[[7],[3,'innerWidth']],[3,';']])
Z([[7],[3,'backIconVisible']])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_101=true;
var x=['./hotel/pages/buy/components/common/navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_101_1()
var tU9=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eV9=_v()
_(tU9,eV9)
if(_oz(z,2,e,s,gg)){eV9.wxVkey=1
}
var bW9=_v()
_(tU9,bW9)
if(_oz(z,3,e,s,gg)){bW9.wxVkey=1
}
eV9.wxXCkey=1
bW9.wxXCkey=1
_(r,tU9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/buy/components/common/navigation-bar/index.wxml'] = [$gwx35_XC_101, './hotel/pages/buy/components/common/navigation-bar/index.wxml'];else __wxAppCode__['hotel/pages/buy/components/common/navigation-bar/index.wxml'] = $gwx35_XC_101( './hotel/pages/buy/components/common/navigation-bar/index.wxml' );
	;__wxRoute = "hotel/pages/buy/components/common/navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/buy/components/common/navigation-bar/index.js";define("hotel/pages/buy/components/common/navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,Component({properties:{title:{type:String,value:""},isPrivacy:{type:Boolean,value:!1},backIconVisible:{type:Boolean,value:!0},deviceUIInfo:{type:Object,value:{}}},data:{displayStyle:"",statusBarHeight:20},observers:{"deviceUIInfo.**":function(t){var i=t||{},e=i.statusBarHeight,a=i.windowWidth,n=i.diviceType,o=Boolean("iOS"===n);this.setData({ios:o,statusBarHeight:e,innerWidth:o?"width: "+(a-94)+"px":"width: "+(a-106)+"px",innerPaddingRight:o?"padding-right: 94px":"padding-right: 106px",leftWidth:o?"width: 94px":"width: 106px"})}},methods:{back:function(){this.triggerEvent("clickNavigationBarGoBack")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/buy/components/common/navigation-bar/index.js'});require("hotel/pages/buy/components/common/navigation-bar/index.js");