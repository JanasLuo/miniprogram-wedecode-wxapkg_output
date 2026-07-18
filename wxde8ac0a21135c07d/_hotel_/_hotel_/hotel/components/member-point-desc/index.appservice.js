$gwx35_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_33 || [];
function gz$gwx35_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[7],[3,'type']]])
Z([1,true])
Z([1,360])
Z([[6],[[7],[3,'info']],[3,'title']])
Z([[6],[[7],[3,'textStyle']],[[7],[3,'type']]])
Z([3,'clickDetail'])
Z([3,'detail'])
Z([[2,'!=='],[[7],[3,'type']],[1,'order']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_33=true;
var x=['./hotel/components/member-point-desc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_33_1()
var o6M=_n('view')
_rz(z,o6M,'class',0,e,s,gg)
var x7M=_mz(z,'member-point-template',['ellipsis',1,'ellipsisWidth',1,'textArrayStr',2,'textStyle',3],[],e,s,gg)
_(o6M,x7M)
var o8M=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,7,e,s,gg)){f9M.wxVkey=1
}
f9M.wxXCkey=1
_(o6M,o8M)
_(r,o6M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/member-point-desc/index.wxml'] = [$gwx35_XC_33, './hotel/components/member-point-desc/index.wxml'];else __wxAppCode__['hotel/components/member-point-desc/index.wxml'] = $gwx35_XC_33( './hotel/components/member-point-desc/index.wxml' );
	;__wxRoute = "hotel/components/member-point-desc/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/member-point-desc/index.js";define("hotel/components/member-point-desc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{info:{type:Object,value:{}},type:String},data:{dot:!1,textStyle:{buy:{1:"font-size: 30rpx; font-weight: 500; color: #222; white-space: nowrap;",2:"margin: 0 4rpx; font-size: 30rpx; font-weight: 700; color: #E02020; white-space: nowrap;"},order:{1:"font-size: 28rpx; font-weight: 500; color: #222; white-space: nowrap;",2:"margin: 0 4rpx; font-size: 28rpx; font-weight: 700; color: #E02020; white-space: nowrap;"}}},methods:{clickDetail:function(){this.triggerEvent("clickShowMemberPointCard")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/member-point-desc/index.js'});require("hotel/components/member-point-desc/index.js");