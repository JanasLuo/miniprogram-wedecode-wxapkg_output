$gwx39_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_81 || [];
function gz$gwx39_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([[7],[3,'showMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_81=true;
var x=['./youxuan-sub-4/9709.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_81_1()
var oZ9=_v()
_(r,oZ9)
if(_oz(z,0,e,s,gg)){oZ9.wxVkey=1
var f19=_v()
_(oZ9,f19)
if(_oz(z,1,e,s,gg)){f19.wxVkey=1
}
f19.wxXCkey=1
}
oZ9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/9709.wxml'] = [$gwx39_XC_81, './youxuan-sub-4/9709.wxml'];else __wxAppCode__['youxuan-sub-4/9709.wxml'] = $gwx39_XC_81( './youxuan-sub-4/9709.wxml' );
	;__wxRoute = "youxuan-sub-4/9709";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/9709.js";define("youxuan-sub-4/9709.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=require("./24f9.js");e().yx_req("./b8a1.js")(t),(0,i.defineComponent)({properties:{valList:{type:Array,value:[]},title:{type:String,value:""},indicatorStyle:{type:String,value:""},isShow:{type:Boolean,value:!1},currentNumIndex:{type:Array,value:[]},showMask:{type:Boolean,value:!0}},externalClasses:["indicator","mask-class"],methods:{closeDistrictNumList:function(){this.setData({isShow:!1}),this.triggerEvent("close",{})},setConfirm:function(e){var t=this.data.currentNumIndex;this.triggerEvent("confirm",{val:t}),this.setData({isShow:!1})},onDistrictNumChange:function(e){var t=e.detail.value;this.setData({currentNumIndex:t})},handleMaskClick:function(){this.setData({isShow:!1}),this.triggerEvent("closeMask",{})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/9709.js'});require("youxuan-sub-4/9709.js");