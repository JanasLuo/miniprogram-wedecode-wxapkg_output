$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./common/components/theme-provider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var eFP=_n('slot')
_(r,eFP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['common/components/theme-provider/index.wxml'] = [$gwx_XC_48, './common/components/theme-provider/index.wxml'];else __wxAppCode__['common/components/theme-provider/index.wxml'] = $gwx_XC_48( './common/components/theme-provider/index.wxml' );
	;__wxRoute = "common/components/theme-provider/index";__wxRouteBegin = true;__wxAppCurrentFile__="common/components/theme-provider/index.js";define("common/components/theme-provider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("X4H3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{X4H3:function(e,t,r){r.r(t);var n=r("u8kV");function a(){return getApp?getApp().getShopTheme():Promise.resolve(0)}Object(n.c)({properties:{template:{type:Function,observer:"updateStyle"}},data:{style:""},attached(){this.updateStyle()},methods:{updateStyle(){var{template:e}=this.data;Promise.all([a().then(e=>{var{colors:t}=e;return[t.general,t["main-bg"],t["main-text"],t["vice-bg"],t["vice-text"],t["start-bg"],t["end-bg"]]}),a().then(e=>{var{colors:t}=e;return Object.keys(t).reduce((e,r)=>e+"--"+r+":"+t[r]+";","")})]).then(t=>{var[r,n]=t,a=(e=>"\n--theme-general: "+e[0]+";\n--theme-main-bg: "+e[1]+";\n--theme-main-text: "+e[2]+";\n--theme-vice-bg: "+e[3]+";\n--theme-vice-text: "+e[4]+";\n--theme-gradient-start: "+e[5]+";\n--theme-gradient-end: "+e[6]+";\n")(r)+n;"function"==typeof e&&(a+=e(r)),this.setYZData({style:a})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'common/components/theme-provider/index.js'});require("common/components/theme-provider/index.js");