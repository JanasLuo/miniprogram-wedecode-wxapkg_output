$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'user']])
Z([3,'id'])
Z([3,'about-user'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'sex']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'sex']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./pages/player_list/player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var eN3=_v()
_(r,eN3)
var bO3=function(xQ3,oP3,oR3,gg){
var cT3=_n('view')
_rz(z,cT3,'class',2,xQ3,oP3,gg)
var hU3=_v()
_(cT3,hU3)
if(_oz(z,3,xQ3,oP3,gg)){hU3.wxVkey=1
}
var oV3=_v()
_(cT3,oV3)
if(_oz(z,4,xQ3,oP3,gg)){oV3.wxVkey=1
}
hU3.wxXCkey=1
oV3.wxXCkey=1
_(oR3,cT3)
return oR3
}
eN3.wxXCkey=2
_2z(z,0,bO3,e,s,gg,eN3,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/player_list/player.wxml'] = [$gwx_XC_42, './pages/player_list/player.wxml'];else __wxAppCode__['pages/player_list/player.wxml'] = $gwx_XC_42( './pages/player_list/player.wxml' );
	;__wxRoute = "pages/player_list/player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/player_list/player.js";define("pages/player_list/player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Page({data:{user:[{name:"江州",avatar:"../../image/avatar1.png",sex:"0",date:"2020年1月30日上午4点33分",id:"1"},{name:"李梦瑶",avatar:"../../image/avatar.png",sex:"1",date:"2020年1月30日上午4点33分",id:"2"},{name:"江州",avatar:"../../image/avatar1.png",sex:"0",date:"2020年1月30日上午4点33分",id:"3"},{name:"李梦瑶",avatar:"../../image/avatar.png",sex:"1",date:"2020年1月30日上午4点33分",id:"4"},{name:"江州",avatar:"../../image/avatar1.png",sex:"0",date:"2020年1月30日上午4点33分",id:"5"}]},onLoad:function(a){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/player_list/player.js'});require("pages/player_list/player.js");