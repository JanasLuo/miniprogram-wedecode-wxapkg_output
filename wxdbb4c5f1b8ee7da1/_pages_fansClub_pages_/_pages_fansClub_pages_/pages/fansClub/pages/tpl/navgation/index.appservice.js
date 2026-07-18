$gwx29_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_10 || [];
function gz$gwx29_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSupport']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_10=true;
var x=['./pages/fansClub/pages/tpl/navgation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_10_1()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_n('slot')
_(hYD,oZD)
}
hYD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/navgation/index.wxml'] = [$gwx29_XC_10, './pages/fansClub/pages/tpl/navgation/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/navgation/index.wxml'] = $gwx29_XC_10( './pages/fansClub/pages/tpl/navgation/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/navgation/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/navgation/index.js";define("pages/fansClub/pages/tpl/navgation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{navigationText:String},data:{isSupport:!0},attached:function(){var n=t.systemInfoSync();if(!n||!n.version||n.version.match(/^(\d+)\./)[1]<7||"function"!=typeof wx.getMenuButtonBoundingClientRect)this.setData({isSupport:!1});else{var e=wx.getMenuButtonBoundingClientRect(),i=e.top,o=e.height,a=n.statusBarHeight,s=2*(i-a)+o;i<a&&(s=34+o),this.setData({navigtaionFontSize:n.fontSizeSetting,navigtaionHeight:a<20?20:a,customTabHeight:s})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/navgation/index.js'});require("pages/fansClub/pages/tpl/navgation/index.js");