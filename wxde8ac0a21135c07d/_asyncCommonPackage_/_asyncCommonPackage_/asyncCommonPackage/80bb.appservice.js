$gwx42_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_41 || [];
function gz$gwx42_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleMaskClick'])
Z(z[0])
Z([1,true])
Z([3,'top: -90rpx;'])
Z([[7],[3,'popShow']])
Z(z[2])
Z(z[2])
Z([[6],[[7],[3,'noticeData']],[3,'popupBgUrl']])
Z([3,'notice-bg'])
Z(z[7])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'495rpx']]])
Z([3,'notice'])
Z([3,''])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_41=true;
var x=['./asyncCommonPackage/80bb.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_41_1()
var cFV=_mz(z,'agde',['bind:close',0,'bind:maskclick',1,'catchtouchmove',1,'closeBtnStyle',2,'show',3,'showMask',4,'showCloseButton',5],[],e,s,gg)
var hGV=_v()
_(cFV,hGV)
if(_oz(z,7,e,s,gg)){hGV.wxVkey=1
var oHV=_mz(z,'aebi',['isBlockImg',-1,'class',8,'src',1,'webpConf',2],[],e,s,gg)
_(hGV,oHV)
}
else{hGV.wxVkey=2
var cIV=_mz(z,'scroll-view',['class',11,'scrollY',1],[],e,s,gg)
_(hGV,cIV)
}
hGV.wxXCkey=1
hGV.wxXCkey=3
hGV.wxXCkey=3
_(r,cFV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/80bb.wxml'] = [$gwx42_XC_41, './asyncCommonPackage/80bb.wxml'];else __wxAppCode__['asyncCommonPackage/80bb.wxml'] = $gwx42_XC_41( './asyncCommonPackage/80bb.wxml' );
	;__wxRoute = "asyncCommonPackage/80bb";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/80bb.js";define("asyncCommonPackage/80bb.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=require("./2d0c.js");e().yx_req("./b8a1.js")(t)({properties:{noticeVO:{type:Object,value:{},observer:function(e){this.setData({noticeData:(0,i.initNotice)(e)})}},popShow:{type:Boolean,value:!1}},methods:{handleMaskClick:function(){this.triggerEvent("closePop")}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/80bb.js'});require("asyncCommonPackage/80bb.js");