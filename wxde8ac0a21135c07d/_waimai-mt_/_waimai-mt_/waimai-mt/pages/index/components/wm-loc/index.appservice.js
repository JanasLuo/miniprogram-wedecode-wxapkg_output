$gwx65_XC_154=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_154 || [];
function gz$gwx65_XC_154_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_154_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_154_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_154_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loc-wrap'])
Z([3,'onNavTap'])
Z([a,[3,'loc '],[[2,'?:'],[[7],[3,'useWhiteTheme']],[1,'white'],[1,'']]])
Z([3,'loc-icon'])
Z([[2,'?:'],[[7],[3,'useWhiteTheme']],[1,'https://p1.meituan.net/scarlett/faa5c4c82b25cc89dedf14ee17849d392106.png'],[1,'http://p0.meituan.net/scarlett/34eb394fa6ec9b15eaf9ad1c86a56f1a1588.png']])
Z([[2,'&&'],[[7],[3,'locType']],[[7],[3,'locName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_154_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_154_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_154=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_154=true;
var x=['./waimai-mt/pages/index/components/wm-loc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_154_1()
var oF8=_n('view')
_rz(z,oF8,'class',0,e,s,gg)
var cH8=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var hI8=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cH8,hI8)
_(oF8,cH8)
var fG8=_v()
_(oF8,fG8)
if(_oz(z,5,e,s,gg)){fG8.wxVkey=1
}
fG8.wxXCkey=1
_(r,oF8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_154";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_154();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/wm-loc/index.wxml'] = [$gwx65_XC_154, './waimai-mt/pages/index/components/wm-loc/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/wm-loc/index.wxml'] = $gwx65_XC_154( './waimai-mt/pages/index/components/wm-loc/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/wm-loc/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/wm-loc/index.js";define("waimai-mt/pages/index/components/wm-loc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../mt-app-adaptor.js").Component)({properties:{locState:{type:String,value:"loading"},locName:{type:String,value:""},locTemp:{type:String,value:""},locType:{type:String,value:""},useWhiteTheme:{type:Boolean,value:!1}},data:{tip:!1},detached:function(){this.timer&&(clearTimeout(this.timer),this.timer=null)},methods:{onNavTap:function(){this.triggerEvent("navloc")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/wm-loc/index.js'});require("waimai-mt/pages/index/components/wm-loc/index.js");