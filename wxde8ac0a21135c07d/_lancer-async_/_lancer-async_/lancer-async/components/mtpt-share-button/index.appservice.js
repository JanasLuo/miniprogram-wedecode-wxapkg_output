$gwx14_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_52 || [];
function gz$gwx14_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'drag-element'])
Z([3,'scaleToFill'])
Z([[7],[3,'backgroundImage']])
Z([a,[3,'width: '],[[7],[3,'size']],[3,'rpx; height: '],[[7],[3,'size']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_52=true;
var x=['./lancer-async/components/mtpt-share-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_52_1()
var oFS=_mz(z,'image',['class',0,'mode',1,'src',1,'style',2],[],e,s,gg)
_(r,oFS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-share-button/index.wxml'] = [$gwx14_XC_52, './lancer-async/components/mtpt-share-button/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-share-button/index.wxml'] = $gwx14_XC_52( './lancer-async/components/mtpt-share-button/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-share-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-share-button/index.js";define("lancer-async/components/mtpt-share-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{backgroundImage:{type:String,value:"https://p0.meituan.net/travelcube/17c1da22ebd1313c7c78658c7e6a0f1611568.png"},size:{type:Number,value:88},initY:{type:Number,value:252},rightSide:{type:Boolean,value:!0},isTabBar:{type:Boolean,value:!0},zIndex:{type:Number,value:999},movablePadding:{type:Number,value:16},lancer:Object},lifetimes:{attached:function(){var t=this;e.getSystemInfo({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.system||"",r=e.statusBarHeight;void 0===r&&(r=20);var i=a.includes("iOS"),n=i?44:48,s=r+n;t.setData({statusBarHeight:r,navBarHeight:n,totalHeight:s})}});var a=(this.properties||{}).lancer;a&&a.lxReport({type:"MV",bid:"b_18rn2o36",valLab:{button_name:"自定义分享"}})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-share-button/index.js'});require("lancer-async/components/mtpt-share-button/index.js");