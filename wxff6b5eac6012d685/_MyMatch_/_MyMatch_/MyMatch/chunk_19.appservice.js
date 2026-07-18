$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_11 || [];
function gz$gwx6_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'certificateList']])
Z([3,'index'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'certificateList']],[[2,'!='],[[6],[[7],[3,'certificateList']],[3,'length']],[1,0]]],[[7],[3,'isLoading']]])
Z([[6],[[7],[3,'item']],[3,'address']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'==='],[[6],[[7],[3,'certificateList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var f3E=_v()
_(r,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_v()
_(c7E,l9E)
if(_oz(z,2,o6E,h5E,gg)){l9E.wxVkey=1
var a0E=_v()
_(l9E,a0E)
if(_oz(z,3,o6E,h5E,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
}
l9E.wxXCkey=1
return c7E
}
f3E.wxXCkey=2
_2z(z,0,c4E,e,s,gg,f3E,'item','index','index')
var o2E=_v()
_(r,o2E)
if(_oz(z,4,e,s,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'] = [$gwx6_XC_11, './MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'];else __wxAppCode__['MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'] = $gwx6_XC_11( './MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml' );
	;__wxRoute = "MyMatch/pages/memberCertificateManager/memberCertificateManager";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/memberCertificateManager/memberCertificateManager.js";define("MyMatch/pages/memberCertificateManager/memberCertificateManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=getApp(),e=require("../../../utils/util");Page({data:{certificateList:[],curTabId:0,page:{current:1,size:5,descs:"create_time",total:0}},switch:function(t){this.setData({curTabId:t.target.dataset.curtabid,certificateList:[],page:{current:1,size:5,descs:"create_time"}}),this.memberCertificateManagerList({type:this.data.curTabId})},onLoad:function(t){console.log(t),""!=t.type&&this.setData({curTabId:t.type}),console.log(this.data.curTabId),null==this.data.curTabId&&this.setData({curTabId:0}),this.memberCertificateManagerList({type:this.data.curTabId})},memberCertificateManagerList:function(r){var i=this,s=this;r.current=this.data.page.current,r.size=this.data.page.size,r.descs=this.data.page.descs,e.requestGet(a.globalData.url+"xqwl-integral/api/memberCertificateManager/list",r,(function(a){""==a.data.data.records||null==a.data.data.records||"[]"==JSON.stringify(a.data.data.records)||"{}"==JSON.stringify(a.data.data.records)?s.setData({noData:"暂无数据"}):s.setData({certificateList:[].concat(t(i.data.certificateList),t(a.data.data.records)),page:{total:a.data.data.total,current:a.data.data.current}})}))},onShow:function(){},onReachBottom:function(){var t=this.data.page.current;this.data.certificateList.length<this.data.page.total&&(this.setData({page:{current:t+1,size:5,descs:"create_time"}}),this.memberCertificateManagerList({type:this.data.curTabId}))},onShareAppMessage:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}},onShareTimeline:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/memberCertificateManager/memberCertificateManager.js'});require("MyMatch/pages/memberCertificateManager/memberCertificateManager.js");