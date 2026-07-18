$gwx35_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_32 || [];
function gz$gwx35_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'prevent'])
Z(z[0])
Z([3,'container'])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'rpx']])
Z([[6],[[7],[3,'point']],[3,'calculateItemList']])
Z([[6],[[7],[3,'item']],[3,'operator']])
Z([1,true])
Z([1,690])
Z([[6],[[7],[3,'grade']],[3,'titleExplain']])
Z([[7],[3,'textStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_32=true;
var x=['./hotel/components/member-point-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_32_1()
var cVM=_mz(z,'view',['catch:tap',0,'catch:touchmove',1,'class',1,'style',2],[],e,s,gg)
var hWM=_v()
_(cVM,hWM)
var oXM=function(oZM,cYM,l1M,gg){
var t3M=_v()
_(l1M,t3M)
if(_oz(z,5,oZM,cYM,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
return l1M
}
hWM.wxXCkey=2
_2z(z,4,oXM,e,s,gg,hWM,'item','index','')
var e4M=_mz(z,'member-point-template',['ellipsis',6,'ellipsisWidth',1,'textArrayStr',2,'textStyle',3],[],e,s,gg)
_(cVM,e4M)
_(r,cVM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/member-point-card/index.wxml'] = [$gwx35_XC_32, './hotel/components/member-point-card/index.wxml'];else __wxAppCode__['hotel/components/member-point-card/index.wxml'] = $gwx35_XC_32( './hotel/components/member-point-card/index.wxml' );
	;__wxRoute = "hotel/components/member-point-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/member-point-card/index.js";define("hotel/components/member-point-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{height:Number,title:String,point:{type:Object,value:{}},grade:{type:Object,value:{},observer:function(e){var t=e&&e.memberRealLevel;this.setData({levelGradeNumberPos:this.data._levelGradePosMap[t]})}}},options:{pureDataPattern:/^_/},data:{_levelGradePosMap:{0:[114,56],1:[206,56],2:[346,56],3:[488,56],4:[574,56]},levelGradeNumberPos:[114,56],textStyle:{1:"font-weight: 400; color: #666; font-size: 24rpx; white-space: nowrap;",2:"font-weight: 600; color: #DB1D1D; font-size: 24rpx; margin: 0 4rpx; white-space: nowrap;"}},methods:{cancel:function(){this.triggerEvent("cancel")},prevent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/member-point-card/index.js'});require("hotel/components/member-point-card/index.js");