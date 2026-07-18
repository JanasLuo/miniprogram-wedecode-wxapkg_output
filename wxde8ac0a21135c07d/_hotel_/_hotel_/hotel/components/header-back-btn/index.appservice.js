$gwx35_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_27 || [];
function gz$gwx35_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'>='],[[7],[3,'navBGOpacity']],[1,0.3]],[1,'black'],[1,'white']])
Z([3,'commonNavAttr'])
Z([3,'clickBackBtn'])
Z([1,true])
Z([1,'15'])
Z([[7],[3,'mtlm']])
Z([a,[3,'rgba(255,255,255,'],[[2,'?:'],[[7],[3,'navBGOpacity']],[[7],[3,'navBGOpacity']],[1,0]],[3,')']])
Z([[2,'?:'],[[2,'>='],[[7],[3,'navBGOpacity']],[1,0.3]],[1,'美团酒店'],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_27=true;
var x=['./hotel/components/header-back-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_27_1()
var h5L=_mz(z,'my-nav',['backBtdStyle',0,'bind:commonNavAttr',1,'bind:goback',1,'isShowMTText',2,'marginLeft',3,'mtlm',4,'navbarBgColor',5,'vTitle',6],[],e,s,gg)
_(r,h5L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/header-back-btn/index.wxml'] = [$gwx35_XC_27, './hotel/components/header-back-btn/index.wxml'];else __wxAppCode__['hotel/components/header-back-btn/index.wxml'] = $gwx35_XC_27( './hotel/components/header-back-btn/index.wxml' );
	;__wxRoute = "hotel/components/header-back-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/header-back-btn/index.js";define("hotel/components/header-back-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i,n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),o=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");Component({properties:{navBGOpacity:{type:Number,observer:function(){}},mtlm:Boolean},data:{iPhoneX:null===o.Nifty||void 0===o.Nifty||null===(e=o.Nifty.Core)||void 0===e||null===(t=e.env)||void 0===t||null===(i=t.getDiviceInfo())||void 0===i?void 0:i.isIphoneX,top:"top: "+(n.getMenuButtonBoundingClientRect().top+4)+"px"},methods:{clickBackBtn:function(){this.triggerEvent("clickNavBack")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/header-back-btn/index.js'});require("hotel/components/header-back-btn/index.js");