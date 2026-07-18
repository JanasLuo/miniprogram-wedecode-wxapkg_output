$gwx65_XC_147=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_147 || [];
function gz$gwx65_XC_147_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_147_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_147_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_147_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapCouponBtn'])
Z([3,'newuser-growth-container'])
Z([a,[3,'background-image: url(\x27'],[[6],[[7],[3,'newUserGrowth']],[3,'bgUrl']],[3,'\x27)']])
Z([3,'newuser-growth-icon'])
Z([[6],[[7],[3,'newUserGrowth']],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_147_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_147_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_147=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_147=true;
var x=['./waimai-mt/pages/index/components/newuser-growth/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_147_1()
var eX7=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var bY7=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(eX7,bY7)
_(r,eX7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_147";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_147();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/newuser-growth/index.wxml'] = [$gwx65_XC_147, './waimai-mt/pages/index/components/newuser-growth/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/newuser-growth/index.wxml'] = $gwx65_XC_147( './waimai-mt/pages/index/components/newuser-growth/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/newuser-growth/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/newuser-growth/index.js";define("waimai-mt/pages/index/components/newuser-growth/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js"),r=e.Component,i=e.wx,t=require("../../../../utils/lx.js"),n=require("../../../../utils/webview-link-generator.js");r({properties:{newUserGrowth:{type:Object,value:null,observer:function(e){e&&this.lxNewUserGrowthView()}}},methods:{onTapCouponBtn:function(){this.lxNewUserGrowthClick();var e=(0,n.linkGeneratorSync)({url:this.properties.newUserGrowth.clickUrl,webviewQuery:{onHideRemain:1}});i.navigateTo({url:e})},lxNewUserGrowthView:function(){t.lxMge.view({val_bid:"b_xg1h9yaq"})},lxNewUserGrowthClick:function(){t.lxMge.click({val_bid:"b_pxw66u9e"})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/newuser-growth/index.js'});require("waimai-mt/pages/index/components/newuser-growth/index.js");